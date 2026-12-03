import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';
import { validate } from '../middleware/validate.middleware';
import { asyncHandler } from '../utils/asyncHandler';
import { adminCreateSchema, adminStatusSchema, adminUpdateSchema, createAdmin, getAdminById, getAdmins, setAdminStatus, updateAdmin } from '../controllers/admin.controller';

const router = Router();
router.use(authMiddleware, requireRole('SUPER_ADMIN'));
router.get('/', asyncHandler(getAdmins));
router.get('/:id', asyncHandler(getAdminById));
router.post('/', validate(adminCreateSchema), asyncHandler(createAdmin));
router.patch('/:id', validate(adminUpdateSchema), asyncHandler(updateAdmin));
router.patch('/:id/status', validate(adminStatusSchema), asyncHandler(setAdminStatus));
export default router;
