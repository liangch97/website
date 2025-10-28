import { create } from 'zustand';
import { persist, createJSONStorage, type StateStorage } from 'zustand/middleware';

import { AuthResponse, User } from '../types';

const createStorage = (): StateStorage => {
  if (typeof window === 'undefined') {
    const memoryStorage: Record<string, string> = {};
    return {
      getItem: (name: string) => memoryStorage[name] ?? null,
      setItem: (name: string, value: string) => {
        memoryStorage[name] = value;
      },
      removeItem: (name: string) => {
        delete memoryStorage[name];
      },
    };
  }

  return {
    getItem: (name: string) => window.localStorage.getItem(name),
    setItem: (name: string, value: string) => window.localStorage.setItem(name, value),
    removeItem: (name: string) => window.localStorage.removeItem(name),
  };
};

interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  status: 'idle' | 'loading' | 'authenticated' | 'error';
  error?: string;
  setAuth: (response: AuthResponse) => void;
  setUser: (user: User | null) => void;
  clearAuth: () => void;
  setStatus: (status: AuthState['status']) => void;
  setError: (error?: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      refreshToken: null,
      isAuthenticated: false,
      status: 'idle',
      setAuth: ({ user, token, refreshToken }) =>
        set({ user, token, refreshToken: refreshToken ?? null, isAuthenticated: true, status: 'authenticated', error: undefined }),
      setUser: (user) => set((state) => ({ user, isAuthenticated: Boolean(user && state.token) })),
      clearAuth: () =>
        set({ user: null, token: null, refreshToken: null, isAuthenticated: false, status: 'idle', error: undefined }),
      setStatus: (status) => set({ status }),
      setError: (error) => set({ error }),
    }),
    {
      name: 'auth-storage',
      partialize: ({ user, token, refreshToken }) => ({ user, token, refreshToken }),
      storage: createJSONStorage(createStorage),
    }
  )
);
