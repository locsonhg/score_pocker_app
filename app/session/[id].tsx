import { FlashList, ListRenderItem } from "@shopify/flash-list";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import {
  Alert,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";

import { AppButton } from "@/components/AppButton";
import { Badge } from "@/components/Badge";
import { PlayerRow } from "@/components/PlayerRow";
import { useSessionActions, useSessionById } from "@/hooks/useSessions";
import { useTheme } from "@/hooks/useTheme";
import { spacing } from "@/theme/spacing";
import { typography } from "@/theme/typography";
import type { Player, ScoreDelta } from "@/types/session";

const AnimatedView = Animated.createAnimatedComponent(View);

export default function SessionDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const session = useSessionById(id);
  const {
    updateScore,
    resetScores,
    deleteSession,
    addPlayer,
    cancelSession,
    reactivateSession,
  } = useSessionActions();
  const [playerName, setPlayerName] = useState("");
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const isCancelled = session?.status === "cancelled";

  const fadeStyle = useAnimatedStyle(() => ({
    opacity: withTiming(isCancelled ? 0.6 : 1, { duration: 250 }),
  }));

  const handleScoreChange = useCallback(
    (playerId: string) => (delta: ScoreDelta) => {
      if (!session) return;
      updateScore(session.id, playerId, delta);
    },
    [session, updateScore],
  );

  const handleReset = useCallback(() => {
    if (!session) return;
    Alert.alert("Đặt lại điểm?", "Toàn bộ người chơi sẽ về 0 điểm.", [
      { text: "Huỷ", style: "cancel" },
      {
        text: "Xác nhận",
        style: "destructive",
        onPress: () => resetScores(session.id),
      },
    ]);
  }, [resetScores, session]);

  const handleDelete = useCallback(() => {
    if (!session) return;
    Alert.alert("Xoá ván?", "Thao tác này không thể hoàn tác.", [
      { text: "Giữ lại", style: "cancel" },
      {
        text: "Xoá",
        style: "destructive",
        onPress: () => {
          deleteSession(session.id);
          router.back();
        },
      },
    ]);
  }, [deleteSession, router, session]);

  const handleAddPlayer = useCallback(() => {
    if (!session) return;
    const trimmed = playerName.trim();
    if (!trimmed || session.players.length >= 10) return;
    addPlayer(session.id, trimmed);
    setPlayerName("");
  }, [addPlayer, playerName, session]);

  const toggleStatus = useCallback(() => {
    if (!session) return;
    if (session.status === "cancelled") {
      reactivateSession(session.id);
    } else {
      cancelSession(session.id);
    }
  }, [cancelSession, reactivateSession, session]);

  const renderPlayer = useCallback<ListRenderItem<Player>>(
    ({ item, index }) => (
      <PlayerRow
        player={item}
        position={index + 1}
        onScoreChange={handleScoreChange(item.id)}
        disabled={isCancelled}
      />
    ),
    [handleScoreChange, isCancelled],
  );

  const headerComponent = useMemo(() => {
    if (!session) return null;
    return (
      <AnimatedView style={[styles.header, fadeStyle]}>
        <View style={styles.headingRow}>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.backLabel}>{"<"}</Text>
          </Pressable>
          <Badge
            label={session.status === "active" ? "ĐANG CHƠI" : "ĐÃ HUỶ"}
            variant={session.status === "active" ? "success" : "danger"}
          />
        </View>
        <Text style={styles.sessionTitle}>{session.name}</Text>
        <Text style={styles.meta}>Số người chơi: {session.players.length}</Text>
        <View style={styles.controlsRow}>
          <AppButton
            label={
              session.status === "cancelled" ? "Kích hoạt lại ván" : "Huỷ ván"
            }
            onPress={toggleStatus}
            variant="ghost"
          />
          <AppButton label="Xoá ván" onPress={handleDelete} variant="ghost" />
        </View>
        <View style={styles.addPlayerRow}>
          <TextInput
            placeholder="Nhập tên người chơi"
            placeholderTextColor={colors.textMuted}
            style={styles.playerInput}
            value={playerName}
            editable={!isCancelled}
            onChangeText={setPlayerName}
          />
          <Pressable
            style={styles.addButton}
            onPress={handleAddPlayer}
            disabled={isCancelled}
          >
            <Text style={styles.addButtonText}>Thêm</Text>
          </Pressable>
        </View>
        <AppButton
          label="Đặt lại toàn bộ điểm"
          onPress={handleReset}
          disabled={isCancelled}
        />
      </AnimatedView>
    );
  }, [
    colors.textMuted,
    fadeStyle,
    handleAddPlayer,
    handleDelete,
    handleReset,
    isCancelled,
    playerName,
    router,
    session,
    styles,
    toggleStatus,
  ]);

  if (!session) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Text style={styles.empty}>Không tìm thấy ván.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <AnimatedView style={[styles.flex, fadeStyle]}>
        <FlashList
          data={session.players}
          renderItem={renderPlayer}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={headerComponent}
          estimatedItemSize={160}
          ListEmptyComponent={
            <Text style={styles.empty}>
              Hãy thêm ít nhất một người chơi để bắt đầu.
            </Text>
          }
        />
      </AnimatedView>
    </SafeAreaView>
  );
}

const createStyles = (colors: Record<string, string>) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    flex: {
      flex: 1,
    },
    listContent: {
      padding: spacing.page,
      paddingBottom: spacing.page * 2,
    },
    header: {
      marginBottom: spacing.xxl,
      gap: spacing.lg,
    },
    headingRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    backLabel: {
      color: colors.text,
      fontSize: typography.body,
    },
    sessionTitle: {
      color: colors.text,
      fontSize: typography.heading2,
      fontWeight: "700",
    },
    meta: {
      color: colors.textMuted,
    },
    controlsRow: {
      flexDirection: "row",
      gap: spacing.md,
    },
    addPlayerRow: {
      flexDirection: "row",
      gap: spacing.md,
    },
    playerInput: {
      flex: 1,
      backgroundColor: colors.surface,
      borderRadius: 16,
      color: colors.text,
      paddingHorizontal: spacing.xl,
      height: 56,
    },
    addButton: {
      backgroundColor: colors.primary,
      borderRadius: 16,
      paddingHorizontal: spacing.xxl,
      justifyContent: "center",
    },
    addButtonText: {
      color: colors.surface,
      fontWeight: "700",
    },
    empty: {
      color: colors.textMuted,
      marginTop: spacing.xl,
      textAlign: "center",
    },
  });
