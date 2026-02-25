import { ReactNode, useMemo } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';

import { useTheme } from '@/hooks/useTheme';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import type { ColorTokens } from '@/theme/colors';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export type AppButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  icon?: ReactNode;
  variant?: 'primary' | 'ghost';
};

export const AppButton = ({ label, onPress, disabled, icon, variant = 'primary' }: AppButtonProps) => {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const animatedStyle = useAnimatedStyle(() => ({
    opacity: withTiming(disabled ? 0.4 : 1),
  }));

  return (
    <AnimatedPressable
      style={[styles.base, variant === 'ghost' ? styles.ghost : styles.primary, animatedStyle]}
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
    >
      {icon}
      <Text style={[styles.label, variant === 'ghost' && styles.ghostText]}>{label}</Text>
    </AnimatedPressable>
  );
};

const createStyles = (colors: Record<ColorTokens, string>) =>
  StyleSheet.create({
    base: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 24,
      paddingVertical: spacing.lg,
      paddingHorizontal: spacing.xxl,
      gap: spacing.sm,
    },
    primary: {
      backgroundColor: colors.primary,
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.3,
      shadowRadius: 16,
    },
    ghost: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: colors.border,
    },
    label: {
      color: colors.surface,
      fontSize: typography.body,
      fontWeight: '600',
    },
    ghostText: {
      color: colors.text,
    },
  });
