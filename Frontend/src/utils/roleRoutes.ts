// ============================================================================
// roleRoutes — V-Accel Parking Network
// Centralized role → default route. Do NOT duplicate role → path logic.
// ============================================================================

import type { Role } from '../features/auth/authTypes';

export function getRoleDashboard(role: Role | undefined | null): string {
  switch (role) {
    case 'SUPER_ADMIN':
      return '/super-admin';
    case 'ADMIN':
      return '/admin';
    case 'DRIVER':
      return '/dashboard';
    default:
      return '/';
  }
}