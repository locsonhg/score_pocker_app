import { memo, useCallback, useMemo } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import Animated, { useSharedValue, withSpring, useAnimatedStyle } from 'react-native-reanimated';

import { useTheme } from '@/hooks/useTheme';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export type ScoreButtonProps = {
  value: -5 | -1 | 1 | 5;
  onPress: (value: -5 | -1 | 1 | 5) => void;
  disabled?: boolean;
};

const ScoreButtonComponent = ({ value, onPress, disabled }: ScoreButtonProps) => {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: disabled ? 0.5 : 1,
  }));

  const handlePress = useCallback(() => {
    if (disabled) return;
    scale.value = withSpring(0.95, {}, () => {
      scale.value = withSpring(1);
    });
    onPress(value);
  }, [disabled, onPress, scale, value]);

  return (
    <AnimatedPressable
      style={[styles.button, value > 0 ? styles.positive : styles.negative, animatedStyle]}
      onPress={handlePress}
      disabled={disabled}
    >
      <Text style={styles.label}>{value > 0 ? `+${value}` : value}</Text>
    </AnimatedPressable>
  );
};

export const ScoreButton = memo(ScoreButtonComponent);

const createStyles = (colors: Record<string, string>) =>
  StyleSheet.create({
    button: {
      width: 56,
      height: 56,
      borderRadius: 28,
      justifyContent: 'center',
      alignItems: 'center',
      marginHorizontal: spacing.xs,
    },
    positive: {
      backgroundColor: 'rgba(34,197,94,0.2)',
      borderWidth: 1,
      borderColor: colors.success,
    },
    negative: {
      backgroundColor: 'rgba(246,78,96,0.2)',
      borderWidth: 1,
      borderColor: colors.danger,
    },
    label: {
      color: colors.text,
      fontSize: typography.body,
      fontWeight: '600',
    },
  });
