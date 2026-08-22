import nodemailer from 'nodemailer';
import type { Transporter } from 'nodemailer';
import { config, isMailConfigured } from '../config';

let transporter: Transporter | null = null;

/** Lazily created singleton transport - one connection pool for the process. */
function getTransporter(): Transporter {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: config.mail.host,
      port: config.mail.port,
      secure: config.mail.secure, // true for 465, false for 587 (STARTTLS)
      auth: { user: config.mail.user, pass: config.mail.pass },
    });
  }
  return transporter;
}

export type ContactMessage = {
  name: string;
  email: string;
  message: string;
};

/** Escapes user input before it goes anywhere near an HTML email body. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildHtml({ name, email, message }: ContactMessage): string {
  return `
  <div style="font-family:'Segoe UI',Helvetica,Arial,sans-serif;background:#FFF8F3;padding:28px;">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:18px;padding:28px;
                box-shadow:0 12px 32px -16px rgba(255,158,196,0.6);">
      <h2 style="margin:0 0 6px;color:#4A1942;font-size:20px;">New portfolio message</h2>
      <p style="margin:0 0 22px;color:#8B5A7D;font-size:13px;">Sent from your portfolio contact form</p>

      <p style="margin:0 0 8px;color:#4A1942;font-size:14px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p style="margin:0 0 18px;color:#4A1942;font-size:14px;"><strong>Email:</strong>
        <a href="mailto:${escapeHtml(email)}" style="color:#FF7FB0;">${escapeHtml(email)}</a>
      </p>

      <div style="background:#FFF0F6;border-radius:12px;padding:16px;color:#4A1942;font-size:14px;
                  line-height:1.6;white-space:pre-wrap;">${escapeHtml(message)}</div>
    </div>
  </div>`;
}

/**
 * Delivers a contact-form submission.
 *
 * `replyTo` is set to the sender so hitting Reply in the inbox answers them
 * directly, while the From header stays on the authenticated SMTP account
 * (spoofing the visitor's address gets the mail binned by SPF/DMARC).
 */
export async function sendContactEmail(payload: ContactMessage): Promise<void> {
  const subject = `Portfolio message from ${payload.name}`;
  const text = `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`;

  if (config.mail.dryRun || !isMailConfigured()) {
    // Dry run keeps local development working without real credentials.
    console.log('[mailer] DRY RUN - message not sent:\n', { subject, ...payload });
    if (!config.mail.dryRun) {
      throw new Error('Email service is not configured on the server.');
    }
    return;
  }

  await getTransporter().sendMail({
    from: config.mail.from,
    to: config.mail.to,
    replyTo: `${payload.name} <${payload.email}>`,
    subject,
    text,
    html: buildHtml(payload),
  });
}
