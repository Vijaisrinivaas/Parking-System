// ============================================================================
// Seed Users — V-Accel Parking Network
// DEV ONLY. Replace with real backend auth later.
// Fixed OTP for all dev accounts: 123456
// ============================================================================

import type { User } from '../features/auth/authTypes';

/**
 * Dev OTP accepted for every seeded account.
 * Real OTP verification will come from the backend.
 */
export const DEV_OTP = '123456';

export const seedUsers: User[] = [
  {
    id: 'user-001',
    name: 'VijaiSrinivaas',
    phone: '9000000001',
    role: 'SUPER_ADMIN',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'user-002',
    name: 'Priya Sharma',
    phone: '9000000002',
    role: 'ADMIN',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'user-003',
    name: 'Karthik Raj',
    phone: '9000000003',
    role: 'ADMIN',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'user-004',
    name: 'Rahul Kumar',
    phone: '9000000004',
    role: 'DRIVER',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'user-005',
    name: 'Sneha Devi',
    phone: '9000000005',
    role: 'DRIVER',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'user-006',
    name: 'Vijay Raj',
    phone: '9000000006',
    role: 'DRIVER',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
];

/**
 * Look up a seeded user by phone number.
 * Returns null if no matching account exists.
 */
export function findSeedUser(phone: string): User | null {
  return seedUsers.find((u) => u.phone === phone) ?? null;
}

/**
 * Convenience list for dev-login hint UI.
 */
export const devLoginHints = seedUsers.map((u) => ({
  name: u.name,
  phone: u.phone,
  role: u.role,
  otp: DEV_OTP,
}));