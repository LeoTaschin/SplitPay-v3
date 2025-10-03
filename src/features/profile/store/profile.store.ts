import { create } from 'zustand';
import { UserProfile } from '../models/user';

type ProfileState = {
  profile: UserProfile | null;
  setProfile: (profile: UserProfile | null) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
};

export const useProfileStore = create<ProfileState>((set) => ({
  profile: null,
  setProfile: (profile) => set({ profile }),
  updateProfile: (updates) =>
    set((s) => ({
      profile: s.profile ? { ...s.profile, ...updates } : null,
    })),
}));
