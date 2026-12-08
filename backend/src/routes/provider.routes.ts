import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';
import { validate } from '../middleware/validate.middleware';
import { asyncHandler } from '../utils/asyncHandler';
import {
  createProvider,
  createProviderSchema,
  getProviderById,
  getProviders,
  providerKycSchema,
  updateProvider,
  updateProviderSchema,
  updateProviderKyc,
} from '../controllers/provider.controller';

const router = Router();

// All provider routes require auth + SUPER_ADMIN (admin/provider roles will be added later).
router.use(authMiddleware, requireRole('SUPER_ADMIN'));

router.get('/', asyncHandler(getProviders));

router.post(
  '/',
  validate(createProviderSchema),
  asyncHandler(createProvider)
);

router.get('/:id', asyncHandler(getProviderById));

router.patch(
  '/:id',
  validate(updateProviderSchema),
  asyncHandler(updateProvider)
);

router.patch(
  '/:id/kyc',
  validate(providerKycSchema),
  asyncHandler(updateProviderKyc)
);

export default router;