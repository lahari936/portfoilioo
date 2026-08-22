import type { RequestHandler } from 'express';
import type { ZodSchema } from 'zod';

/**
 * Validates and sanitises `req.body` against a Zod schema.
 * On success the parsed (trimmed, typed) value replaces the raw body, so
 * controllers never touch unvalidated input.
 */
export function validateBody(schema: ZodSchema): RequestHandler {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const first = result.error.issues[0];
      res.status(400).json({
        ok: false,
        message: first?.message ?? 'Invalid request body.',
        errors: result.error.issues.map((i) => ({
          field: i.path.join('.'),
          message: i.message,
        })),
      });
      return;
    }

    req.body = result.data;
    next();
  };
}
