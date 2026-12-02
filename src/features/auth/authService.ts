// ============================================================================
// Authentication Service — V-Accel Parking Network
// Transport boundary between UI and backend.
//
// Phase 1: dev stub (clearly labeled). No fake endpoints, no fake network delays.
// Phase 2+: replace each function body with a real fetch/axios call.
//           UI (Login/OTP) and AuthContext do NOT need to change.
// ============================================================================

import type { AuthResponse, LoginRequest, OTPRequest, User } from './authTypes';

/**
 * DEV STUB — send OTP.
 * Real implementation:
 *   return fetch('/api/auth/send-otp', { method: 'POST', body: JSON.stringify(req) })
 *     .then(r => r.json());
 */
export async function sendOTP(_req: LoginRequest): Promise<{ success: boolean; message: string }> {
  // No backend yet — return a deterministic success envelope.
  return { success: true, message: 'OTP sent (dev mode)' };
}

/**
 * DEV STUB — verify OTP and return authenticated user.
 *
 * Fixed dev OTP: "123456" for any phone number.
 * Role is inferred from phone prefix so Phase 2 can be tested later:
 *   - phone ending in 00 → SUPER_ADMIN
 *   - phone ending in 11 → ADMIN
 *   - otherwise          → DRIVER
 *
 * This is DEV-ONLY logic. The real backend will decide role.
 */
export async function verifyOTP(req: OTPRequest): Promise<AuthResponse> {
  if (req.otp !== '123456') {
    throw new Error('Invalid OTP. Use 123456 in dev mode.');
  }

  let role: User['role'] = 'DRIVER';
  if (req.phone.endsWith('00')) role = 'SUPER_ADMIN';
  else if (req.phone.endsWith('11')) role = 'ADMIN';

  const user: User = {
    id: `dev-${req.phone}`,
    name: role === 'DRIVER' ? 'Driver' : role === 'ADMIN' ? 'Admin' : 'Super Admin',
    phone: req.phone,
    role,
    createdAt: new Date().toISOString(),
  };

  return { user };
}

/**
 * DEV STUB — logout.
 * Real implementation: invalidate refresh token on server, clear cookies.
 */
export async function logout(): Promise<void> {
  return;
}

/**
 * DEV STUB — fetch current user from backend (e.g. using stored JWT).
 * In Phase 1, session restore is handled directly by AuthContext from localStorage.
 */
export async function getCurrentUser(): Promise<User | null> {
  return null;
}