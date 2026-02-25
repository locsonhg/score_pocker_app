import { ReactNode, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/hooks/useTheme';

const SUITS = [
  { icon: '♥', color: '#F94144' },
  { icon: '♦', color: '#F94144' },
  { icon: '♣', color: '#1D3557' },
  { icon: '♠', color: '#1D3557' },
];

const buildDecorations = () =>
  Array.from({ length: 10 }).map((_, index) => {
    const suit = SUITS[index % SUITS.length];
    return {
      ...suit,
      top: Math.random() * 90 + 5,
      left: Math.random() * 80,
      scale: Math.random() * 1.4 + 0.6,
      opacity: Math.random() * 0.15 + 0.05,
      rotate: `${Math.random() * 360}deg`,
    };
  });

export type SuitBackdropProps = {
  children: ReactNode;
};

export const SuitBackdrop = ({ children }: SuitBackdropProps) => {
  const { colors } = useTheme();
  const decorations = useMemo(() => buildDecorations(), []);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={styles.gradientLayer}>
        <View style={[styles.glow, styles.glowOne]} />
        <View style={[styles.glow, styles.glowTwo]} />
      </View>
      {decorations.map((item, index) => (
        <Text
          key={`${item.icon}-${index}`}
          style={[
            styles.suit,
            {
              color: item.color,
              top: `${item.top}%`,
              left: `${item.left}%`,
              opacity: item.opacity,
              transform: [{ scale: item.scale }, { rotate: item.rotate }],
            },
          ]}
        >
          {item.icon}
        </Text>
      ))}
      <View style={styles.content}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  gradientLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  glow: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    opacity: 0.15,
  },
  glowOne: {
    backgroundColor: '#F94144',
    top: 40,
    left: -60,
  },
  glowTwo: {
    backgroundColor: '#1D3557',
    bottom: 80,
    right: -50,
  },
  suit: {
    position: 'absolute',
    fontSize: 72,
  },
  content: {
    flex: 1,
  },
});
