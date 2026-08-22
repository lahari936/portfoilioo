import rateLimit from 'express-rate-limit';

/**
 * Contact form limiter: 5 submissions per IP per 15 minutes.
 * Enough for a genuine visitor who mistypes their email, useless for a bot.
 */
export const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    ok: false,
    message: 'Too many messages sent from this address. Please try again in a little while.',
  },
});

/** Broad limiter for everything else - a cheap shield against scraping. */
export const globalLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, message: 'Too many requests. Please slow down.' },
});
