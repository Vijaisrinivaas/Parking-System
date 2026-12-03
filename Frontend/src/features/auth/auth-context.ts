import { createContext } from 'react';
import type { AuthResponse, AuthState } from './authTypes';

export interface AuthContextValue extends AuthState {
  setSession: (response: AuthResponse) => void;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);
