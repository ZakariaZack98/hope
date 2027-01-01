/**
 * ফাইল: lib/notifications/email.ts
 * বিবরণ: Hostinger SMTP (nodemailer) ইমেইল সার্ভিস ও HTML-এস্কেপড/প্লেইন-টেক্সট টেমপ্লেট।
 * নিরাপত্তা: কখনোই SMTP_PASS, raw consent token, full consent URL বা raw OTP লগ করা যাবে না।
 */
import nodemailer from "nodemailer";

export type EmailSendResult =
  | { ok: true; messageId?: string }
  | { ok: false; code: "SMTP_NOT_CONFIGURED" | "SMTP_SEND_FAILED"; message: string };

interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
}

/** HTML XSS প্রতিরোধে স্পেশাল ক্যারেক্টার এস্কেপ করে */
export function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const DEFAULT_SMTP_HOST = "smtp.hostinger.com";
const DEFAULT_SMTP_PORT = 465;
const DEFAULT_SMTP_FROM = "HOPE by AFF <info@asianfertilityfoundation.org>";

function readSmtpConfig(): SmtpConfig | null {
  const host = process.env.SMTP_HOST?.trim() || DEFAULT_SMTP_HOST;
  const portRaw = process.env.SMTP_PORT?.trim() || String(DEFAULT_SMTP_PORT);
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM?.trim() || DEFAULT_SMTP_FROM;

  if (!user || !pass) {
    return null;
  }

  const port = Number(portRaw);
  if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    return null;
  }

  const secureEnv = process.env.SMTP_SECURE?.trim().toLowerCase();
  const secure =
    secureEnv === "false" || secureEnv === "0"
      ? false
      : secureEnv === "true" || secureEnv === "1"
        ? true
        : port === 465;

  return { host, port, secure, user, pass, from };
}

/**
 * SMTP কনফিগারেশন ও সংযোগ নন-ফ্যাটালভাবে যাচাই করে (SMTP_PASS কখনো লগ করে না)।
 */
export async function verifySmtpConfig(): Promise<
  { ok: true } | { ok: false; code: "SMTP_NOT_CONFIGURED" | "SMTP_VERIFY_FAILED"; message: string }
> {
  const cfg = readSmtpConfig();
  if (!cfg) {
    return {
      ok: false,
      code: "SMTP_NOT_CONFIGURED",
      message: "SMTP_USER or SMTP_PASS is missing.",
    };
  }
  try {
    const transporter = createTransporter(cfg);
    await transporter.verify();
    return { ok: true };
  } catch {
    return {
      ok: false,
      code: "SMTP_VERIFY_FAILED",
      message: "Could not verify SMTP server connection.",
    };
  }
}

function createTransporter(cfg: SmtpConfig) {
  return nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    auth: {
      user: cfg.user,
      pass: cfg.pass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
}

/**
 * অভিভাবকের ইমেইলে গার্ডিয়ান কনসেন্ট লিংক পাঠায়।
 * কখনোই raw token বা full consentUrl লগ করবে না।
 */
export async function sendGuardianConsentEmail(input: {
  to: string;
  studentName: string;
  consentUrl: string;
}): Promise<EmailSendResult> {
  const cfg = readSmtpConfig();
  if (!cfg) {
    return {
      ok: false,
      code: "SMTP_NOT_CONFIGURED",
      message: "Email delivery service is not configured.",
    };
  }

  const safeName = escapeHtml(input.studentName.trim());
  const safeUrl = escapeHtml(input.consentUrl);

  const subject = "HOPE by AFF — Guardian Consent Required";
  const text = [
    "Hello,",
    "",
    `A student enrolment application for ${input.studentName.trim()} has been submitted to the HOPE by AFF Health Ambassador Programme.`,
    "",
    "Please review the programme scope and submit your parent/guardian consent using the secure link below (valid for 7 days):",
    input.consentUrl,
    "",
    "Guiding rule: Educate and refer, never diagnose. The Health Ambassador certificate recognises course completion only and is not a medical or first-aid licence.",
    "",
    "If you did not expect this email, please ignore it.",
    "",
    "— Asian Fertility Foundation (HOPE by AFF)",
  ].join("\n");

  const html = `
  <div style="font-family: system-ui, -apple-system, sans-serif; color: #2B1B24; max-width: 560px; margin: 0 auto; padding: 24px; border: 1px solid #E6D6DD; border-radius: 12px; background: #FFF9FB;">
    <h2 style="margin: 0 0 12px; color: #8E1245; font-size: 20px;">HOPE by AFF — Guardian Consent Required</h2>
    <p style="font-size: 14px; line-height: 1.6; margin: 0 0 12px;">
      A student enrolment application for <strong>${safeName}</strong> has been submitted to the HOPE by AFF Health Ambassador Programme.
    </p>
    <p style="font-size: 14px; line-height: 1.6; margin: 0 0 20px;">
      Please review the programme scope and submit your parent or guardian consent using the secure button below. This link expires in <strong>7 days</strong>.
    </p>
    <p style="margin: 0 0 20px;">
      <a href="${safeUrl}" style="display: inline-block; background: #8E1245; color: #FFFFFF; text-decoration: none; font-weight: 600; font-size: 14px; padding: 12px 22px; border-radius: 999px;">
        Review &amp; Submit Guardian Consent
      </a>
    </p>
    <p style="font-size: 12px; color: #5A4550; line-height: 1.5; margin: 0 0 12px;">
      If the button does not work, copy and paste this link into your browser:<br />
      <span style="word-break: break-all;">${safeUrl}</span>
    </p>
    <hr style="border: 0; border-top: 1px solid #E6D6DD; margin: 16px 0;" />
    <p style="font-size: 11px; color: #6B5560; line-height: 1.5; margin: 0;">
      Guiding rule: Educate and refer, never diagnose. The Health Ambassador certificate recognises course completion only and is not a medical or first-aid licence. If you did not expect this email, please ignore it.
    </p>
  </div>`;

  try {
    const transporter = createTransporter(cfg);
    const info = await transporter.sendMail({
      from: cfg.from,
      to: input.to.trim(),
      subject,
      text,
      html,
    });
    return { ok: true, messageId: info.messageId };
  } catch {
    return {
      ok: false,
      code: "SMTP_SEND_FAILED",
      message: "Failed to dispatch guardian consent email.",
    };
  }
}

/**
 * পাসওয়ার্ড রিসেট ৬-ডিজিট OTP ইমেইলে পাঠায়।
 * কখনোই raw OTP লগ করবে না।
 */
export async function sendPasswordResetOtpEmail(input: {
  to: string;
  fullName: string;
  otp: string;
  expiresMinutes?: number;
}): Promise<EmailSendResult> {
  const cfg = readSmtpConfig();
  if (!cfg) {
    return {
      ok: false,
      code: "SMTP_NOT_CONFIGURED",
      message: "Email delivery service is not configured.",
    };
  }

  const expiresMinutes = input.expiresMinutes ?? 10;
  const safeName = escapeHtml(input.fullName.trim());
  const safeOtp = escapeHtml(input.otp.trim());

  const subject = "HOPE by AFF — Password Reset Code";
  const text = [
    `Hello ${input.fullName.trim()},`,
    "",
    "We received a request to reset your HOPE by AFF password.",
    "",
    `Your 6-digit verification code is: ${input.otp.trim()}`,
    "",
    `This code expires in ${expiresMinutes} minutes and allows up to 5 attempts.`,
    "",
    "If you did not request a password reset, please ignore this email.",
    "",
    "— Asian Fertility Foundation (HOPE by AFF)",
  ].join("\n");

  const html = `
  <div style="font-family: system-ui, -apple-system, sans-serif; color: #2B1B24; max-width: 560px; margin: 0 auto; padding: 24px; border: 1px solid #E6D6DD; border-radius: 12px; background: #FFF9FB;">
    <h2 style="margin: 0 0 12px; color: #8E1245; font-size: 20px;">Password Reset Code</h2>
    <p style="font-size: 14px; line-height: 1.6; margin: 0 0 12px;">
      Hello <strong>${safeName}</strong>, we received a request to reset your HOPE by AFF account password.
    </p>
    <p style="font-size: 14px; line-height: 1.6; margin: 0 0 16px;">
      Use this 6-digit verification code to set a new password:
    </p>
    <div style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 28px; font-weight: 700; letter-spacing: 6px; color: #8E1245; background: #FFFFFF; border: 2px dashed #E5B8C8; border-radius: 10px; padding: 14px; text-align: center; margin: 0 0 16px;">
      ${safeOtp}
    </div>
    <p style="font-size: 12px; color: #5A4550; line-height: 1.5; margin: 0 0 12px;">
      This code expires in <strong>${expiresMinutes} minutes</strong>. For security, it will be locked after 5 failed attempts.
    </p>
    <hr style="border: 0; border-top: 1px solid #E6D6DD; margin: 16px 0;" />
    <p style="font-size: 11px; color: #6B5560; line-height: 1.5; margin: 0;">
      If you did not request a password reset, you can safely ignore this email.
    </p>
  </div>`;

  try {
    const transporter = createTransporter(cfg);
    const info = await transporter.sendMail({
      from: cfg.from,
      to: input.to.trim(),
      subject,
      text,
      html,
    });
    return { ok: true, messageId: info.messageId };
  } catch {
    return {
      ok: false,
      code: "SMTP_SEND_FAILED",
      message: "Failed to dispatch password reset email.",
    };
  }
}
