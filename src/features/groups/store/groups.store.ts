import { create } from 'zustand';
import { Group } from '../models/group';

type GroupsState = {
  items: Group[];
  set: (items: Group[]) => void;
  add: (g: Group) => void;
  update: (id: string, updates: Partial<Group>) => void;
};

export const useGroupsStore = create<GroupsState>((set) => ({
  items: [],
  set: (items) => set({ items }),
  add: (g) => set((s) => ({ items: [...s.items, g] })),
  update: (id, updates) =>
    set((s) => ({
      items: s.items.map((item) => (item.id === id ? { ...item, ...updates } : item)),
    })),
}));
