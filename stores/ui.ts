import {create} from 'zustand';

type Filters = {
  category?: string;
  maxDistanceKm?: number;
  maxPrice?: number;
};

type UIState = {
  filters: Filters;
  setFilters: (p: Partial<Filters>) => void;
  role: 'Company'|'Worker';
  setRole: (r: 'Company'|'Worker') => void;
};

export const useUIStore = create<UIState>((set) => ({
  filters: {},
  setFilters: (p) => set((s) => ({filters: {...s.filters, ...p}})),
  role: 'Worker',
  setRole: (r) => set({role: r})
}));

