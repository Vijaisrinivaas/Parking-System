import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';
import { validate } from '../middleware/validate.middleware';
import { asyncHandler } from '../utils/asyncHandler';
import { createPricing, getPricing, pricingCreateSchema, pricingUpdateSchema, updatePricing } from '../controllers/pricing.controller';

const router = Router();
router.get('/', authMiddleware, asyncHandler(getPricing));
router.post('/', authMiddleware, requireRole('ADMIN', 'SUPER_ADMIN'), validate(pricingCreateSchema), asyncHandler(createPricing));
router.patch('/:id', authMiddleware, requireRole('ADMIN', 'SUPER_ADMIN'), validate(pricingUpdateSchema), asyncHandler(updatePricing));
export default router;
