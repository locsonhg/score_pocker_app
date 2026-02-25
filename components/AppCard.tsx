import { ReactNode, useMemo } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

import { useTheme } from '@/hooks/useTheme';
import type { ColorTokens } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

const AnimatedView = Animated.createAnimatedComponent(View);

export type AppCardProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  muted?: boolean;
  disabled?: boolean;
};

export const AppCard = ({ children, style, muted, disabled }: AppCardProps) => {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <AnimatedView
      entering={FadeIn.duration(250)}
      exiting={FadeOut.duration(150)}
      style={[
        styles.card,
        muted && styles.muted,
        disabled && styles.disabled,
        style,
      ]}
    >
      {children}
    </AnimatedView>
  );
};

const createStyles = (colors: Record<ColorTokens, string>) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.surface,
      borderRadius: 20,
      padding: spacing.xl,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.border,
      shadowColor: colors.border,
      shadowOpacity: 0.25,
      shadowOffset: { width: 0, height: 10 },
      shadowRadius: 20,
    },
    muted: {
      backgroundColor: colors.surfaceMuted,
    },
    disabled: {
      opacity: 0.5,
    },
  });
