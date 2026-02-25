import { memo, useCallback, useEffect, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { useTheme } from '@/hooks/useTheme';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import type { Player, ScoreDelta } from '@/types/session';

import { Badge } from './Badge';
import { ScoreButton } from './ScoreButton';

const AnimatedView = Animated.createAnimatedComponent(View);

export type PlayerRowProps = {
  player: Player;
  position: number;
  onScoreChange: (delta: ScoreDelta) => void;
  disabled?: boolean;
};

const PlayerRowComponent = ({ player, position, onScoreChange, disabled }: PlayerRowProps) => {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const medalMap = useMemo(
    () => ({
      1: { label: 'VÀNG', variant: 'gold' as const },
      2: { label: 'BẠC', variant: 'silver' as const },
      3: { label: 'ĐỒNG', variant: 'bronze' as const },
    }),
    [],
  );
  const scale = useSharedValue(1);

  useEffect(() => {
    scale.value = 1.05;
    scale.value = withSpring(1, { damping: 8 });
  }, [player.score, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: disabled ? 0.5 : 1,
  }));

  const handlePress = useCallback(
    (value: ScoreDelta) => {
      if (disabled) return;
      onScoreChange(value);
    },
    [disabled, onScoreChange],
  );

  const medal = medalMap[position] ?? null;
  const scoreColor = player.score < 0 ? colors.negative : colors.primary;

  return (
    <AnimatedView style={[styles.container, animatedStyle]}>
      <View style={styles.infoRow}>
        <View>
          <Text style={styles.name}>{player.name}</Text>
          {medal ? (
            <Badge label={medal.label} variant={medal.variant} style={styles.badge} />
          ) : (
            <Text style={styles.rankLabel}>Hạng #{position}</Text>
          )}
        </View>
        <Text style={[styles.score, { color: scoreColor }]}>{player.score}</Text>
      </View>
      <View style={styles.actionsRow}>
        <ScoreButton value={-5} onPress={handlePress} disabled={disabled} />
        <ScoreButton value={-1} onPress={handlePress} disabled={disabled} />
        <ScoreButton value={1} onPress={handlePress} disabled={disabled} />
        <ScoreButton value={5} onPress={handlePress} disabled={disabled} />
      </View>
    </AnimatedView>
  );
};

export const PlayerRow = memo(PlayerRowComponent);

const createStyles = (colors: Record<string, string>) =>
  StyleSheet.create({
    container: {
      borderRadius: 20,
      padding: spacing.xl,
      backgroundColor: colors.surface,
      marginBottom: spacing.lg,
    },
    infoRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    name: {
      color: colors.text,
      fontSize: typography.title,
      fontWeight: '600',
    },
    rankLabel: {
      color: colors.textMuted,
      marginTop: spacing.xs,
    },
    badge: {
      marginTop: spacing.xs,
    },
    score: {
      fontSize: typography.score,
      fontWeight: '700',
    },
    actionsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
  });
