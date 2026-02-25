import { memo, useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { useTheme } from '@/hooks/useTheme';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import type { GameSession } from '@/types/session';

import { AppCard } from './AppCard';
import { Badge } from './Badge';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const SUIT_BADGES = [
  { icon: '♥', color: '#F94144' },
  { icon: '♦', color: '#F94144' },
  { icon: '♣', color: '#1D3557' },
  { icon: '♠', color: '#1D3557' },
] as const;

export type SessionCardProps = {
  session: GameSession;
  onPress?: () => void;
  onLongPress?: () => void;
  onReactivate?: () => void;
  onDelete?: () => void;
};

const SessionCardComponent = ({ session, onPress, onLongPress, onReactivate, onDelete }: SessionCardProps) => {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const sortedPlayers = useMemo(() => session.players.slice(0, 4), [session.players]);

  return (
    <AnimatedPressable entering={FadeIn} onPress={onPress} onLongPress={onLongPress}>
      <AppCard muted style={[styles.container, session.status === 'cancelled' && styles.cancelled]}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{session.name}</Text>
          <View style={styles.headerActions}>
            {session.status === 'cancelled' ? (
              <View style={styles.cancelledRow}>
                <Badge label="ĐÃ HUỶ" variant="danger" />
                {onReactivate && (
                  <Pressable style={styles.reactivateButton} onPress={onReactivate}>
                    <Text style={styles.reactivateText}>Mở lại</Text>
                  </Pressable>
                )}
              </View>
            ) : null}
            <Pressable hitSlop={10} onPress={onDelete} disabled={!onDelete} style={!onDelete && styles.deleteDisabled}>
              <Text style={styles.deleteIcon}>🗑</Text>
            </Pressable>
          </View>
        </View>
        <View style={styles.playerList}>
          {sortedPlayers.map((player, index) => (
            <View key={player.id} style={styles.playerRow}>
              <Text style={[styles.suitIcon, { color: SUIT_BADGES[index]?.color ?? colors.textMuted }]}>
                {SUIT_BADGES[index]?.icon ?? '•'}
              </Text>
              <Text style={styles.playerName}>{player.name}</Text>
              <Text
                style={[
                  styles.playerScore,
                  player.score < 0 && styles.negativeScore,
                ]}
              >
                {player.score}
              </Text>
            </View>
          ))}
          {session.players.length === 0 && <Text style={styles.empty}>Chưa có người chơi</Text>}
        </View>
      </AppCard>
    </AnimatedPressable>
  );
};

export const SessionCard = memo(SessionCardComponent);

const createStyles = (colors: Record<string, string>) =>
  StyleSheet.create({
    container: {
      marginBottom: spacing.lg,
    },
    cancelled: {
      opacity: 0.5,
    },
    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: spacing.lg,
    },
    headerActions: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
    },
    cancelledRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },
    reactivateButton: {
      borderRadius: 999,
      borderWidth: 1,
      borderColor: colors.primary,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
    },
    reactivateText: {
      color: colors.primary,
      fontWeight: '600',
    },
    deleteIcon: {
      fontSize: 20,
    },
    deleteDisabled: {
      opacity: 0.4,
    },
    title: {
      color: colors.text,
      fontSize: typography.title,
      fontWeight: '600',
    },
    playerList: {
      gap: spacing.md,
    },
    playerRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    suitIcon: {
      fontSize: typography.heading2,
      width: 28,
      marginRight: spacing.md,
    },
    playerName: {
      flex: 1,
      color: colors.text,
      fontSize: typography.body,
    },
    playerScore: {
      fontSize: typography.body,
      fontWeight: '600',
      color: colors.text,
    },
    negativeScore: {
      color: colors.negative,
    },
    empty: {
      color: colors.textMuted,
    },
  });
