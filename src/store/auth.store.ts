import { create } from 'zustand';

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
};

type AuthState = {
  user: AuthUser | null;
  setUser: (u: AuthUser | null) => void;
  isAuthenticated: () => boolean;
};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  setUser: (u) => set({ user: u }),
  isAuthenticated: () => !!get().user,
}));
