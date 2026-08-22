import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { config, isMailConfigured } from './config';
import routes from './routes';
import { globalLimiter } from './middleware/rateLimit';
import { errorHandler, notFound } from './middleware/errorHandler';

const app = express();

// Render/Railway/Vercel sit behind a proxy - required for correct client IPs,
// which express-rate-limit needs to key its buckets.
app.set('trust proxy', 1);

app.use(helmet());
app.use(express.json({ limit: '32kb' })); // contact messages are tiny
app.use(globalLimiter);

// Only the configured frontend origins may call this API.
app.use(
  cors({
    origin(origin, callback) {
      // Same-origin/curl/server-to-server requests have no Origin header.
      if (!origin) return callback(null, true);
      if (config.corsOrigins.includes(origin)) return callback(null, true);
      callback(new Error(`Origin ${origin} is not allowed by CORS.`));
    },
    methods: ['GET', 'POST'],
  })
);

app.use('/api', routes);

app.use(notFound);
app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`[server] listening on http://localhost:${config.port} (${config.nodeEnv})`);
  console.log(`[server] allowed origins: ${config.corsOrigins.join(', ')}`);

  if (!isMailConfigured()) {
    console.warn(
      '[server] SMTP is not fully configured - contact form will fail unless MAIL_DRY_RUN=true. See .env.example.'
    );
  }
});

export default app;
