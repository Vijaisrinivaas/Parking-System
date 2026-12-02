// ============================================================================
// Authentication Types — V-Accel Parking Network
// Single source of truth for auth-related TypeScript shapes.
// Phase 1: authentication only. Role enforcement is Phase 2.
// ============================================================================

/**
 * Application roles.
 * Defined now so User always carries a role — but NOT enforced in Phase 1.
 * Phase 2 will use this in RoleRoute / ProtectedRoute allowedRoles.
 */
export type Role = 'SUPER_ADMIN' | 'ADMIN' | 'DRIVER';

/**
 * The authenticated user object.
 * Shape is intentionally aligned with a future backend response
 * (id, name, phone, role, timestamps).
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
  /** true while restoring session from storage on app boot */
  isLoading: boolean;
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
 * Successful authentication response.
 * In Phase 1 this is produced by the dev stub in authService.
 * In production it will be replaced by the backend response.
 */
export interface AuthResponse {
  user: User;
  /** Reserved for real backend: JWT access token */
  accessToken?: string;
  /** Reserved for real backend: refresh token */
  refreshToken?: string;
}