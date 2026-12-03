import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';
import { validate } from '../middleware/validate.middleware';
import { asyncHandler } from '../utils/asyncHandler';
import { getPendingSites, setSiteVerification, siteVerifySchema } from '../controllers/site.controller';

const router = Router();
router.use(authMiddleware, requireRole('SUPER_ADMIN'));
router.get('/pending', asyncHandler(getPendingSites));
router.patch('/sites/:id/verify', validate(siteVerifySchema), asyncHandler(setSiteVerification));
export default router;
