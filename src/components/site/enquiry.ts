import { company } from "@/data/site";

export type Fields = {
  name: string;
  phone: string;
  email: string;
  message: string;
};
export type Errors = Partial<
  Record<"name" | "phone" | "email" | "message", string>
>;

export const limits = { name: 100, phone: 30, email: 200, message: 2000 };

/** Mirrors the checks in server/cpanel-mail/public/enquiry.php. */
export function validate(fields: Fields): Errors {
  const errors: Errors = {};
  const phone = fields.phone.trim();
  const email = fields.email.trim();
  const digits = phone.replace(/\D/g, "").length;

  if (!fields.name.trim()) errors.name = "Enter your name.";
  if (!phone && !email) {
    errors.phone = "Enter a phone number or an email address.";
  }
  if (phone && (digits < 10 || digits > 15 || /[^\d\s()+.-]/.test(phone))) {
    errors.phone = "Check the phone number. It should have at least 10 digits.";
  }
  if (email && !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@.,;<>]{2,}$/.test(email)) {
    errors.email = "Check the email address, for example name@company.com.";
  }
  if (!fields.message.trim()) {
    errors.message = "Tell us a little about what you need.";
  }
  return errors;
}

export function compose(fields: Fields, topic: string) {
  const subject = `Enquiry: ${topic}`;
  const phone = fields.phone.trim();
  const email = fields.email.trim();
  const body = [
    `Topic: ${topic}`,
    `Name: ${fields.name.trim()}`,
    ...(phone ? [`Phone: ${phone}`] : []),
    ...(email ? [`Email: ${email}`] : []),
    "",
    fields.message.trim(),
  ].join("\n");
  const gmail = `https://mail.google.com/mail/?${new URLSearchParams({
    view: "cm",
    fs: "1",
    to: company.email,
    su: subject,
    body,
  })}`;
  return {
    // Gmail refuses very long addresses, so those use the email app instead.
    gmail: gmail.length > 7500 ? null : gmail,
    text: `To: ${company.email}\nSubject: ${subject}\n\n${body}`,
    // Mail apps expect CRLF line breaks in a mailto body.
    mailto: `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`,
  };
}
