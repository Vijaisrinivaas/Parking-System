import type { Request, Response } from 'express';
import { z } from 'zod';
import { User } from '../models/User';
import { ApiError } from '../utils/ApiError';
import { otpService } from '../services/otp.service';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../services/token.service';

const revokedRefreshTokens = new Set<string>();

export const sendOtpSchema = z.object({ phone: z.string().min(10).max(15) });
export const verifyOtpSchema = z.object({ phone: z.string().min(10).max(15), otp: z.string().length(6) });

function publicUser(user: any) {
  return {
    id: user.id,
    name: user.name,
    phone: user.phone,
    ...(user.email ? { email: user.email } : {}),
    role: user.role,
    createdAt: user.createdAt?.toISOString?.() || user.createdAt,
    updatedAt: user.updatedAt?.toISOString?.() || user.updatedAt,
  };
}

export async function sendOtp(req: Request, res: Response) {
  await otpService.sendOtp(req.body.phone);
  res.json({ success: true, message: 'OTP sent successfully' });
}

export async function verifyOtp(req: Request, res: Response) {
  const { phone, otp } = req.body as { phone: string; otp: string };
  if (!otpService.verifyOtp(phone, otp)) {
    throw new ApiError(401, 'INVALID_OTP', 'Invalid or expired OTP');
  }
  const user = await User.findOne({ phone }).lean();
  if (!user) throw new ApiError(404, 'USER_NOT_FOUND', 'No account exists for this phone');
  const accessToken = signAccessToken({ id: user.id, role: user.role });
  const refreshToken = signRefreshToken({ id: user.id, role: user.role });
  res.json({ user: publicUser(user), accessToken, refreshToken });
}

export async function logout(req: Request, res: Response) {
  const refreshToken = req.body?.refreshToken;
  if (typeof refreshToken === 'string') revokedRefreshTokens.add(refreshToken);
  res.json({ success: true, message: 'Logged out successfully' });
}

export async function me(req: Request, res: Response) {
  if (!req.user) throw new ApiError(401, 'UNAUTHORIZED', 'Authentication required');
  const user = await User.findOne({ id: req.user.id }).lean();
  if (!user) throw new ApiError(404, 'USER_NOT_FOUND', 'User not found');
  res.json(publicUser(user));
}

export async function refresh(req: Request, res: Response) {
  const refreshToken = req.body?.refreshToken;
  if (typeof refreshToken !== 'string') throw new ApiError(401, 'UNAUTHORIZED', 'Refresh token required');
  if (revokedRefreshTokens.has(refreshToken)) throw new ApiError(401, 'UNAUTHORIZED', 'Refresh token revoked');
  try {
    const payload = verifyRefreshToken(refreshToken);
    const accessToken = signAccessToken({ id: payload.id, role: payload.role });
    res.json({ accessToken });
  } catch {
    throw new ApiError(401, 'UNAUTHORIZED', 'Invalid or expired refresh token');
  }
}
