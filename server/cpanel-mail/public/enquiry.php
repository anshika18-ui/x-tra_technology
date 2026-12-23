<?php
/**
 * Optional enquiry handler for cPanel hosting. Upload to public_html/api/.
 * Settings and the mail library live in a private folder beside public_html.
 */
declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;

const MAX_PER_HOUR = 5;
const MAX_BODY_BYTES = 20000;

ini_set('display_errors', '0');

function respond(int $status, array $body): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($body);
    exit;
}

/** Trimmed text on one line, so it can never add a mail header. */
function line(mixed $value): string
{
    return is_string($value)
        ? trim(preg_replace('/[\x00-\x1F\x7F]+/', ' ', $value) ?? '')
        : '';
}

/** Records this attempt and says whether the visitor is under the limit. */
function withinLimit(string $folder, string $ip): bool
{
    if (!is_dir($folder) && !@mkdir($folder, 0700, true) && !is_dir($folder)) {
        return false;
    }
    // Tidy up now and then, so addresses are not kept.
    if (random_int(1, 20) === 1) {
        foreach (glob("$folder/*") ?: [] as $old) {
            if (filemtime($old) < time() - 3600) {
                @unlink($old);
            }
        }
    }
    $file = fopen($folder . '/' . hash('sha256', $ip), 'c+');
    if (!$file || !flock($file, LOCK_EX)) {
        return false;
    }
    $recent = array_filter(
        array_map('intval', explode("\n", stream_get_contents($file) ?: '')),
        fn (int $time) => $time > time() - 3600
    );
    $allowed = count($recent) < MAX_PER_HOUR;
    if ($allowed) {
        $recent[] = time();
        rewind($file);
        ftruncate($file, 0);
        fwrite($file, implode("\n", $recent));
    }
    fclose($file);
    return $allowed;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false]);
}

// public_html/api/enquiry.php -> xtra-mail, next to public_html.
$private = getenv('XTRA_MAIL_DIR') ?: dirname(__DIR__, 2) . '/xtra-mail';
if (!is_file("$private/config.php")) {
    error_log('Enquiry form: config.php is missing.');
    respond(503, ['ok' => false]);
}
$config = require "$private/config.php";

if (!in_array($_SERVER['HTTP_ORIGIN'] ?? '', $config['allowed_origins'], true)) {
    respond(403, ['ok' => false]);
}
// A plain cross-site form cannot send this content type.
if (!str_starts_with($_SERVER['CONTENT_TYPE'] ?? '', 'application/json')) {
    respond(415, ['ok' => false]);
}
$raw = file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
$input = strlen($raw) > MAX_BODY_BYTES ? null : json_decode($raw, true);
if (!is_array($input)) {
    respond(400, ['ok' => false]);
}

// Bots fill in the hidden field, or submit faster than anyone can type.
if (line($input['website'] ?? '') !== '' || (int) ($input['elapsed'] ?? 0) < 3000) {
    respond(422, ['ok' => false]);
}

$name = line($input['name'] ?? '');
$phone = line($input['phone'] ?? '');
$email = line($input['email'] ?? '');
$topic = line($input['topic'] ?? '');
$message = is_string($input['message'] ?? null)
    ? trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', '', $input['message']) ?? '')
    : '';

// Mirrors validate() in src/components/site/enquiry.ts.
$errors = [];
$digits = strlen(preg_replace('/\D/', '', $phone));
if ($name === '' || mb_strlen($name) > 100) {
    $errors['name'] = 'Enter your name.';
}
if ($phone === '' && $email === '') {
    $errors['phone'] = 'Enter a phone number or an email address.';
}
if ($phone !== '' && ($digits < 10 || $digits > 15 || mb_strlen($phone) > 30 || preg_match('/[^\d\s()+.-]/', $phone))) {
    $errors['phone'] = 'Check the phone number. It should have at least 10 digits.';
}
if ($email !== '' && (strlen($email) > 200 || !filter_var($email, FILTER_VALIDATE_EMAIL))) {
    $errors['email'] = 'Check the email address, for example name@company.com.';
}
if ($message === '' || mb_strlen($message) > 2000) {
    $errors['message'] = 'Tell us a little about what you need.';
}
if ($errors) {
    respond(422, ['ok' => false, 'errors' => $errors]);
}
$topic = mb_substr($topic, 0, 100) ?: 'Website enquiry';

if (!withinLimit("$private/rate-limit", $_SERVER['REMOTE_ADDR'] ?? '')) {
    respond(429, ['ok' => false]);
}

require "$private/phpmailer/Exception.php";
require "$private/phpmailer/PHPMailer.php";
require "$private/phpmailer/SMTP.php";

try {
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = $config['smtp_host'];
    $mail->Port = $config['smtp_port'];
    $mail->SMTPAuth = $config['smtp_user'] !== '';
    $mail->Username = $config['smtp_user'];
    $mail->Password = $config['smtp_password'];
    $mail->SMTPSecure = $config['smtp_security'];
    $mail->Timeout = 15;
    $mail->CharSet = PHPMailer::CHARSET_UTF8;
    $mail->setFrom($config['from'], 'X-Tra Technology website');
    $mail->addAddress($config['to']);
    if ($email !== '') {
        $mail->addReplyTo($email, $name);
    }
    $mail->Subject = "Enquiry: $topic";
    $mail->Body = "Topic: $topic\nName: $name\n"
        . ($phone !== '' ? "Phone: $phone\n" : '')
        . ($email !== '' ? "Email: $email\n" : '')
        . "\n$message\n";
    $mail->send();
} catch (Throwable $error) {
    error_log('Enquiry form: ' . $error->getMessage());
    respond(502, ['ok' => false]);
}

respond(200, ['ok' => true]);
