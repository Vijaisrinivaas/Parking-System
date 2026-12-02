// ============================================================================
// Authentication Service — V-Accel Parking Network
// DEV MODE: uses src/seed/users.ts + fixed OTP 123456.
// To go live: replace each function body with a real API call.
// UI (Login / OTP / AuthContext) needs no changes.
// ============================================================================

import type { AuthResponse, LoginRequest, OTPRequest, User } from './authTypes';
import { DEV_OTP, findSeedUser } from '../../seed/users';

/**
 * DEV — "send" OTP.
 * Verifies the phone exists in seedUsers; otherwise throws.
 */
export async function sendOTP(
  req: LoginRequest
): Promise<{ success: boolean; message: string }> {
  const user = findSeedUser(req.phone);
  if (!user) {
    throw new Error(
      'No account found for this phone number. Use one of the dev accounts.'
    );
  }
  return {
    success: true,
    message: `OTP sent to ${req.phone} (dev OTP: ${DEV_OTP})`,
  };
}

/**
 * DEV — verify OTP and return the seeded user.
 * Fixed OTP: 123456
 */
export async function verifyOTP(req: OTPRequest): Promise<AuthResponse> {
  if (req.otp !== DEV_OTP) {
    throw new Error(`Invalid OTP. Use ${DEV_OTP} in dev mode.`);
  }
  const user = findSeedUser(req.phone);
  if (!user) {
    throw new Error('No account found for this phone number.');
  }
  return { user };
}

/**
 * DEV — logout. Server-side invalidation comes later.
 */
export async function logout(): Promise<void> {
  return;
}

/**
 * DEV — get current user from backend. Handled by AuthContext in Phase 1.
 */
export async function getCurrentUser(): Promise<User | null> {
  return null;
}