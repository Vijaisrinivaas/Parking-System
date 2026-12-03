import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';
import { validate } from '../middleware/validate.middleware';
import { asyncHandler } from '../utils/asyncHandler';
import { getProviderById, getProviders, providerKycSchema, updateProviderKyc } from '../controllers/provider.controller';

const router = Router();
router.use(authMiddleware, requireRole('SUPER_ADMIN'));
router.get('/', asyncHandler(getProviders));
router.get('/:id', asyncHandler(getProviderById));
router.patch('/:id/kyc', validate(providerKycSchema), asyncHandler(updateProviderKyc));
export default router;
