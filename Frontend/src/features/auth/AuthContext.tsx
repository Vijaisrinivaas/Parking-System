// ============================================================================
// AuthContext holds backend-authenticated identity for presentation and navigation.
// ============================================================================

import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { AuthResponse, User } from './authTypes';
import { AuthContext } from './auth-context';
import type { AuthContextValue } from './auth-context';
import { ApiError, clearAuthTokens, getAccessToken, setAuthTokens } from '../../services/api';
import { getCurrentUser, logout as logoutRequest } from './authService';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUserState] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const restoreSession = async () => {
      if (!getAccessToken()) {
        setIsLoading(false);
        return;
      }

      try {
        const currentUser = await getCurrentUser();
        if (active) setUserState(currentUser);
      } catch (error) {
        if (!active) return;
        if (error instanceof ApiError && error.status === 401) {
          clearAuthTokens();
        } else {
          setAuthError(error instanceof Error ? error.message : 'Unable to verify session');
        }
      } finally {
        if (active) setIsLoading(false);
      }
    };

    void restoreSession();
    return () => { active = false; };
  }, []);

  const setSession = useCallback((response: AuthResponse) => {
    setAuthTokens(response.accessToken, response.refreshToken);
    setAuthError(null);
    setUserState(response.user);
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutRequest();
    } finally {
      clearAuthTokens();
      setUserState(null);
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: !!user,
      isLoading,
      authError,
      setSession,
      logout,
    }),
    [user, isLoading, authError, setSession, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};