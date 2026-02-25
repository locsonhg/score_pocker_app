import { ReactNode, useMemo } from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { useTheme } from '@/hooks/useTheme';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';

export type BadgeProps = {
  label: string;
  variant?: 'default' | 'success' | 'danger' | 'gold' | 'silver' | 'bronze';
  icon?: ReactNode;
  style?: ViewStyle;
};

export const Badge = ({ label, variant = 'default', icon, style }: BadgeProps) => {
  const { colors } = useTheme();
  const variantMap = useMemo(
    () => ({
      default: { bg: colors.surfaceMuted, text: colors.text },
      success: { bg: 'rgba(34,197,94,0.2)', text: colors.success },
      danger: { bg: 'rgba(246,78,96,0.2)', text: colors.danger },
      gold: { bg: 'rgba(250,204,21,0.2)', text: colors.gold },
      silver: { bg: 'rgba(192,196,213,0.2)', text: colors.silver },
      bronze: { bg: 'rgba(193,127,54,0.2)', text: colors.bronze },
    }),
    [colors],
  );
  const palette = variantMap[variant];
  return (
    <View style={[styles.badge, { backgroundColor: palette.bg }, style]}>
      {icon}
      <Text style={[styles.text, { color: palette.text }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 999,
    gap: spacing.xs,
  },
  text: {
    fontSize: typography.caption,
    fontWeight: '600',
  },
});
