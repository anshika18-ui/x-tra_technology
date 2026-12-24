<?php
/**
 * Copy to config.php in this same folder and fill in the mailbox details from
 * cPanel > Email Accounts > Connect Devices. Keep this folder outside
 * public_html, and never commit config.php.
 */
return [
    'smtp_host' => 'mail.example.com',
    'smtp_port' => 465,
    // 'ssl' for port 465, 'tls' for port 587.
    'smtp_security' => 'ssl',
    'smtp_user' => 'website@example.com',
    'smtp_password' => '',

    // The mailbox above. Most hosts refuse to send from any other address.
    'from' => 'website@example.com',
    // Every enquiry goes here. Visitors cannot change it.
    'to' => 'sales@xtratechnology.com',

    // The website's own addresses. Requests from other sites are refused.
    'allowed_origins' => [
        'https://www.xtratechnology.com',
        'https://xtratechnology.com',
    ],
];
