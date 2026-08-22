import { Router } from 'express';
import { listProjects } from '../controllers/projectsController';

const router = Router();

router.get('/', listProjects);

export default router;
