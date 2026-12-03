import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';
import { validate } from '../middleware/validate.middleware';
import { asyncHandler } from '../utils/asyncHandler';
import { createSite, getAllSites, getPendingSites, getSiteById, setSiteStatus, setSiteVerification, siteCreateSchema, siteStatusSchema, siteUpdateSchema, siteVerifySchema, updateSite } from '../controllers/site.controller';

const router = Router();
router.get('/', asyncHandler(getAllSites));
router.get('/pending', authMiddleware, requireRole('SUPER_ADMIN'), asyncHandler(getPendingSites));
router.get('/:id', asyncHandler(getSiteById));
router.post('/', authMiddleware, requireRole('ADMIN', 'SUPER_ADMIN'), validate(siteCreateSchema), asyncHandler(createSite));
router.patch('/:id', authMiddleware, requireRole('ADMIN', 'SUPER_ADMIN'), validate(siteUpdateSchema), asyncHandler(updateSite));
router.patch('/:id/status', authMiddleware, requireRole('ADMIN', 'SUPER_ADMIN'), validate(siteStatusSchema), asyncHandler(setSiteStatus));
router.patch('/:id/verify', authMiddleware, requireRole('SUPER_ADMIN'), validate(siteVerifySchema), asyncHandler(setSiteVerification));
export default router;
