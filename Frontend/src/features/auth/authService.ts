import type { AuthResponse, LoginRequest, OTPRequest, User } from './authTypes';
import { apiGet, apiPost, clearAuthTokens, getRefreshToken } from '../../services/api';

export async function sendOTP(
  req: LoginRequest
): Promise<{ success: boolean; message: string }> {
  return apiPost('auth/send-otp', req);
}

export async function verifyOTP(req: OTPRequest): Promise<AuthResponse> {
  return apiPost('auth/verify-otp', req);
}

export async function logout(): Promise<void> {
  const refreshToken = getRefreshToken();
  try {
    await apiPost('auth/logout', refreshToken ? { refreshToken } : {});
  } finally {
    clearAuthTokens();
  }
}

export async function getCurrentUser(): Promise<User | null> {
  return apiGet<User>('auth/me');
}