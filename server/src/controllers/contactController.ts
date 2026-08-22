import type { RequestHandler } from 'express';
import { z } from 'zod';
import { sendContactEmail } from '../lib/mailer';

/** Same rules as the client-side form - the server never trusts the client. */
export const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(200),
  message: z.string().trim().min(10).max(2000),
  /** Honeypot: real users never fill this hidden field, bots usually do. */
  website: z.string().max(0).optional(),
});

export type ContactBody = z.infer<typeof contactSchema>;

/** POST /api/contact */
export const submitContact: RequestHandler = async (req, res, next) => {
  const { name, email, message } = req.body as ContactBody;

  try {
    await sendContactEmail({ name, email, message });
    res.status(200).json({ ok: true, message: 'Message sent. Thank you for reaching out.' });
  } catch (err) {
    // Bubble up to the error handler, which decides how much to reveal.
    next(err);
  }
};
