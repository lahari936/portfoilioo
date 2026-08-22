import { Router } from 'express';
import { contactLimiter } from '../middleware/rateLimit';
import { validateBody } from '../middleware/validate';
import { contactSchema, submitContact } from '../controllers/contactController';

const router = Router();

// Rate limit first, then validate, then send. Cheapest rejection wins.
router.post('/', contactLimiter, validateBody(contactSchema), submitContact);

export default router;
