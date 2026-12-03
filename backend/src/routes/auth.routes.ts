import { Router } from 'express';
import { validate } from '../middleware/validate.middleware';
import { authMiddleware } from '../middleware/auth.middleware';
import { asyncHandler } from '../utils/asyncHandler';
import { logout, me, refresh, sendOtp, sendOtpSchema, verifyOtp, verifyOtpSchema } from '../controllers/auth.controller';

const router = Router();

router.post('/send-otp', validate(sendOtpSchema), asyncHandler(sendOtp));
router.post('/verify-otp', validate(verifyOtpSchema), asyncHandler(verifyOtp));
router.post('/refresh', asyncHandler(refresh));
router.post('/logout', authMiddleware, asyncHandler(logout));
router.get('/me', authMiddleware, asyncHandler(me));

export default router;
