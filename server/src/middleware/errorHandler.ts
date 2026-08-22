import type { ErrorRequestHandler, RequestHandler } from 'express';
import { config } from '../config';

/** 404 for anything that did not match a route. */
export const notFound: RequestHandler = (_req, res) => {
  res.status(404).json({ ok: false, message: 'Not found.' });
};

/**
 * Last-resort error handler. Logs the real error server-side and returns a
 * generic message in production so internals never leak to the client.
 */
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error('[error]', err);

  const status = typeof err?.status === 'number' ? err.status : 500;
  const message =
    config.isProd && status >= 500
      ? 'Something went wrong on our end. Please try again later.'
      : (err?.message ?? 'Unexpected error.');

  res.status(status).json({ ok: false, message });
};
