import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';
import { validate } from '../middleware/validate.middleware';
import { asyncHandler } from '../utils/asyncHandler';
import { createSlot, createZone, getSlotById, getSlots, getZones, setSlotStatus, slotCreateSchema, slotStatusSchema, zoneCreateSchema } from '../controllers/slot.controller';

const router = Router();
router.get('/sites/:siteId/zones', asyncHandler(getZones));
router.post('/zones', authMiddleware, requireRole('ADMIN', 'SUPER_ADMIN'), validate(zoneCreateSchema), asyncHandler(createZone));
router.get('/sites/:siteId/slots', asyncHandler(getSlots));
router.post('/sites/:siteId/slots', authMiddleware, requireRole('ADMIN', 'SUPER_ADMIN'), validate(slotCreateSchema), asyncHandler(createSlot));
router.get('/slots/:id', asyncHandler(getSlotById));
router.patch('/slots/:id/status', authMiddleware, requireRole('ADMIN', 'SUPER_ADMIN'), validate(slotStatusSchema), asyncHandler(setSlotStatus));
export default router;
