// ============================================================================
// useAuth — V-Accel Parking Network
// Typed hook for consuming AuthContext.
// ============================================================================

import { useContext } from 'react';
import { AuthContext } from './auth-context';

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within <AuthProvider>');
  }
  return ctx;
}