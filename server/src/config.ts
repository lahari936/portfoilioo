import 'dotenv/config';

/**
 * Central config. Everything secret comes from the environment - nothing is
 * hard-coded. See .env.example for the full list.
 */

function bool(value: string | undefined, fallback = false): boolean {
  if (value === undefined) return fallback;
  return ['1', 'true', 'yes', 'on'].includes(value.toLowerCase());
}

export const config = {
  port: Number(process.env.PORT ?? 4000),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  isProd: process.env.NODE_ENV === 'production',

  /** Origins allowed to call this API. */
  corsOrigins: (process.env.CORS_ORIGINS ?? 'http://localhost:5173')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean),

  mail: {
    to: process.env.CONTACT_TO ?? '',
    from: process.env.MAIL_FROM ?? process.env.SMTP_USER ?? '',
    host: process.env.SMTP_HOST ?? '',
    port: Number(process.env.SMTP_PORT ?? 465),
    secure: bool(process.env.SMTP_SECURE, true),
    user: process.env.SMTP_USER ?? '',
    pass: process.env.SMTP_PASS ?? '',
    dryRun: bool(process.env.MAIL_DRY_RUN, false),
  },
};

/** True when there are enough credentials to actually send mail. */
export function isMailConfigured(): boolean {
  const { host, user, pass, to } = config.mail;
  return Boolean(host && user && pass && to);
}
