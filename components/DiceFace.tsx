import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/hooks/useTheme';

const pipLayouts: Record<number, { x: number; y: number }[]> = {
  1: [{ x: 50, y: 50 }],
  2: [
    { x: 25, y: 25 },
    { x: 75, y: 75 },
  ],
  3: [
    { x: 25, y: 25 },
    { x: 50, y: 50 },
    { x: 75, y: 75 },
  ],
  4: [
    { x: 25, y: 25 },
    { x: 75, y: 25 },
    { x: 25, y: 75 },
    { x: 75, y: 75 },
  ],
  5: [
    { x: 25, y: 25 },
    { x: 75, y: 25 },
    { x: 50, y: 50 },
    { x: 25, y: 75 },
    { x: 75, y: 75 },
  ],
  6: [
    { x: 25, y: 25 },
    { x: 75, y: 25 },
    { x: 25, y: 50 },
    { x: 75, y: 50 },
    { x: 25, y: 75 },
    { x: 75, y: 75 },
  ],
};

export type DiceFaceProps = {
  value: number;
  size?: number;
};

const DiceFaceComponent = ({ value, size = 120 }: DiceFaceProps) => {
  const { colors } = useTheme();
  const pips = pipLayouts[value] ?? pipLayouts[1];

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size * 0.2,
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
      ]}
    >
      {pips.map((pip, index) => (
        <View
          key={`${value}-${index}`}
          style={[
            styles.pip,
            {
              backgroundColor: colors.text,
              width: size * 0.16,
              height: size * 0.16,
              borderRadius: size * 0.08,
              left: `${pip.x}%`,
              top: `${pip.y}%`,
              marginLeft: -(size * 0.08),
              marginTop: -(size * 0.08),
            },
          ]}
        />
      ))}
    </View>
  );
};

export const DiceFace = memo(DiceFaceComponent);

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  pip: {
    position: 'absolute',
  },
});
