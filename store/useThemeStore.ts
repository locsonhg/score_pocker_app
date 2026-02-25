import { create } from 'zustand';

export type ThemeScheme = 'dark' | 'light';

export type ThemeSlice = {
  scheme: ThemeScheme;
  toggleScheme: () => void;
  setScheme: (scheme: ThemeScheme) => void;
};

export const useThemeStore = create<ThemeSlice>((set, get) => ({
  scheme: 'dark',
  toggleScheme: () => {
    const next = get().scheme === 'dark' ? 'light' : 'dark';
    set({ scheme: next });
  },
  setScheme: (scheme) => set({ scheme }),
}));
