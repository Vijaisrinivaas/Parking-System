import type { Role } from '../features/auth/authTypes';

/**
 * Centralized role → dashboard route mapping.
 * Add new roles here only.
 */
export const ROLE_DASHBOARDS: Record<Role, string> = {
  SUPER_ADMIN: '/super-admin',
  ADMIN: '/admin',
  DRIVER: '/dashboard',
  PROVIDER: '/provider',
  STAFF: '/staff',
} as Record<Role, string>;

export function getDashboardForRole(role: Role | undefined | null): string {
  if (!role) return '/';
  return ROLE_DASHBOARDS[role] ?? '/';
}