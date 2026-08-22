import type { RequestHandler } from 'express';
import { projects } from '../data/projects';

/** GET /api/projects - optional CMS-lite feed for the frontend. */
export const listProjects: RequestHandler = (req, res) => {
  const onlyFeatured = req.query.featured === 'true';
  const list = onlyFeatured ? projects.filter((p) => p.featured) : projects;

  res.json({ ok: true, count: list.length, projects: list });
};
