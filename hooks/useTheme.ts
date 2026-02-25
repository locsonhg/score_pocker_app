import { useMemo } from 'react';

import { getPalette } from '@/theme/colors';
import { useThemeStore } from '@/store/useThemeStore';

export const useTheme = () => {
  const scheme = useThemeStore((state) => state.scheme);
  const toggleScheme = useThemeStore((state) => state.toggleScheme);
  const setScheme = useThemeStore((state) => state.setScheme);

  const colors = useMemo(() => getPalette(scheme), [scheme]);

  return {
    scheme,
    colors,
    toggleScheme,
    setScheme,
  } as const;
};
