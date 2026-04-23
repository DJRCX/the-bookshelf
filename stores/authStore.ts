import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Customer } from '@/types';
import { STORAGE_KEYS } from '@/lib/constants';

interface AuthState {
  user: Customer | null;
  isAdmin: boolean;
  loginUser: (user: Customer) => void;
  logoutUser: () => void;
  setAdmin: (val: boolean) => void;
  logoutAdmin: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAdmin: false,
      loginUser: (user) => set({ user }),
      logoutUser: () => set({ user: null }),
      setAdmin: (val) => set({ isAdmin: val }),
      logoutAdmin: () => set({ isAdmin: false }),
    }),
    {
      name: STORAGE_KEYS.AUTH,
    }
  )
);
