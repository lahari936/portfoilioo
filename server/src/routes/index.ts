import { Router } from 'express';
import contactRouter from './contact';
import projectsRouter from './projects';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({ ok: true, uptime: process.uptime() });
});

router.use('/contact', contactRouter);
router.use('/projects', projectsRouter);

export default router;
