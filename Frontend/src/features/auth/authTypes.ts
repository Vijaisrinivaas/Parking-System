// ============================================================================
// API-facing authentication types used by the UI.
// ============================================================================

/**
 * Roles returned by the backend and used for navigation only.
 */
export type Role = 'SUPER_ADMIN' | 'ADMIN' | 'DRIVER';

/**
 * The authenticated user object.
 * Authenticated user shape returned by the backend.
 */
export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  role: Role;
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Global auth state exposed via context.
 */
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  authError: string | null;
}

/**
 * Request payload for sending OTP.
 */
export interface LoginRequest {
  phone: string;
}

/**
 * Request payload for verifying OTP.
 */
export interface OTPRequest {
  phone: string;
  otp: string;
}

/**
 * Authentication response returned by the backend.
 */
export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}