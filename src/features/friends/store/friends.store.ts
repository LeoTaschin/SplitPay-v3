import { create } from 'zustand';
import { Friend } from '../models/friend';

type FriendsState = {
  items: Friend[];
  set: (items: Friend[]) => void;
  add: (f: Friend) => void;
};

export const useFriendsStore = create<FriendsState>((set) => ({
  items: [],
  set: (items) => set({ items }),
  add: (f) => set((s) => ({ items: [...s.items, f] })),
}));
