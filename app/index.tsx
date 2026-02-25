import { FlashList, ListRenderItem } from "@shopify/flash-list";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Alert,
  Animated,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { DiceFace } from "@/components/DiceFace";
import { DraggableDiceButton } from "@/components/DraggableDiceButton";
import { SessionCard } from "@/components/SessionCard";
import { SuitBackdrop } from "@/components/SuitBackdrop";
import { useSessionActions, useSessions } from "@/hooks/useSessions";
import { useTheme } from "@/hooks/useTheme";
import { spacing } from "@/theme/spacing";
import { typography } from "@/theme/typography";
import type { GameSession } from "@/types/session";

export default function HomeScreen() {
  const router = useRouter();
  const sessions = useSessions();
  const { addSession, deleteSession, cancelSession, reactivateSession } =
    useSessionActions();
  const [sessionName, setSessionName] = useState("");
  const [diceValue, setDiceValue] = useState<number | null>(null);
  const [diceVisible, setDiceVisible] = useState(false);
  const [diceDisplay, setDiceDisplay] = useState(1);
  const { colors, scheme, toggleScheme } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const spin = useRef(new Animated.Value(0)).current;
  const rollIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const stopTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleDiceRoll = useCallback(
    (_value: number) => {
      setDiceValue(null);
      setDiceVisible(true);
      spin.setValue(0);
      Animated.timing(spin, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }).start();
      if (rollIntervalRef.current) {
        clearInterval(rollIntervalRef.current);
      }
      if (stopTimeoutRef.current) {
        clearTimeout(stopTimeoutRef.current);
      }
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
      rollIntervalRef.current = setInterval(() => {
        setDiceDisplay(Math.floor(Math.random() * 6) + 1);
      }, 100);
      stopTimeoutRef.current = setTimeout(() => {
        if (rollIntervalRef.current) {
          clearInterval(rollIntervalRef.current);
        }
        const finalValue = Math.floor(Math.random() * 6) + 1;
        setDiceDisplay(finalValue);
        setDiceValue(finalValue);
        hideTimeoutRef.current = setTimeout(() => setDiceVisible(false), 600);
      }, 1500);
    },
    [spin],
  );

  useEffect(() => {
    return () => {
      if (rollIntervalRef.current) clearInterval(rollIntervalRef.current);
      if (stopTimeoutRef.current) clearTimeout(stopTimeoutRef.current);
      if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    };
  }, []);

  const handleCreateSession = useCallback(() => {
    const trimmed = sessionName.trim();
    if (!trimmed) return;
    const sessionId = addSession({ name: trimmed });
    setSessionName("");
    router.push(`/session/${sessionId}`);
  }, [addSession, router, sessionName]);

  const handleSessionActions = useCallback(
    (session: GameSession) => {
      Alert.alert(session.name, "Chọn thao tác", [
        session.status === "cancelled"
          ? {
              text: "Kích hoạt lại",
              onPress: () => reactivateSession(session.id),
            }
          : {
              text: "Huỷ ván",
              onPress: () => cancelSession(session.id),
            },
        { text: "Đóng", style: "cancel" },
      ]);
    },
    [cancelSession, reactivateSession],
  );

  const handleDeleteSession = useCallback(
    (session: GameSession) => {
      Alert.alert("Xoá ván?", `Bạn có chắc muốn xoá "${session.name}" không?`, [
        { text: "Không", style: "cancel" },
        {
          text: "Xoá",
          style: "destructive",
          onPress: () => deleteSession(session.id),
        },
      ]);
    },
    [deleteSession],
  );

  const renderSession = useCallback<ListRenderItem<GameSession>>(
    ({ item }) => (
      <SessionCard
        session={item}
        onPress={() => router.push(`/session/${item.id}`)}
        onLongPress={() => handleSessionActions(item)}
        onReactivate={
          item.status === "cancelled"
            ? () => reactivateSession(item.id)
            : undefined
        }
        onDelete={() => handleDeleteSession(item)}
      />
    ),
    [handleDeleteSession, handleSessionActions, reactivateSession, router],
  );

  const listHeader = useMemo(
    () => (
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.title}>Danh sách ván</Text>
            <Text style={styles.subtitle}>
              Theo dõi điểm chơi bài cực nhanh.
            </Text>
          </View>
          <View style={styles.themeToggle}>
            <Pressable style={styles.toggleButton} onPress={toggleScheme}>
              <Text style={styles.toggleButtonText}>
                {scheme === "dark" ? "☾" : "☀︎"}
              </Text>
            </Pressable>
          </View>
        </View>
        <View style={styles.createRow}>
          <TextInput
            placeholder="Tên ván mới"
            placeholderTextColor={colors.textMuted}
            style={styles.input}
            value={sessionName}
            onChangeText={setSessionName}
          />
          <Pressable
            style={styles.startButtonContainer}
            onPress={handleCreateSession}
          >
            <Text style={styles.startButtonText}>Tạo ván</Text>
          </Pressable>
        </View>
      </View>
    ),
    [
      colors.textMuted,
      handleCreateSession,
      scheme,
      sessionName,
      styles,
      toggleScheme,
    ],
  );

  return (
    <SuitBackdrop>
      <SafeAreaView style={styles.safeArea}>
        <FlashList
          data={sessions}
          contentContainerStyle={styles.listContent}
          renderItem={renderSession}
          keyExtractor={(item) => item.id}
          estimatedItemSize={200}
          ListHeaderComponent={listHeader}
          ListEmptyComponent={
            <Text style={styles.empty}>
              Chưa có ván nào, hãy tạo ván đầu tiên!
            </Text>
          }
        />
      </SafeAreaView>
      <DraggableDiceButton onRoll={handleDiceRoll} />
      {diceVisible && (
        <Pressable
          style={styles.diceOverlay}
          onPress={() => setDiceVisible(false)}
        >
          <View style={styles.diceDialog}>
            <Text style={styles.diceTitle}>Lắc xúc xắc 🎲</Text>
            <Animated.View
              style={[
                styles.diceLottieWrapper,
                {
                  transform: [
                    {
                      rotate: spin.interpolate({
                        inputRange: [0, 1],
                        outputRange: ["0deg", "360deg"],
                      }),
                    },
                  ],
                },
              ]}
            >
              <DiceFace value={diceDisplay} size={140} />
            </Animated.View>
            <Text style={styles.diceValue}>{diceValue ?? diceDisplay}</Text>
            <Text style={styles.diceSubtitle}>Chúc bạn may mắn!</Text>
          </View>
        </Pressable>
      )}
    </SuitBackdrop>
  );
}

const createStyles = (colors: Record<string, string>) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: "transparent",
    },
    listContent: {
      padding: spacing.page,
      paddingBottom: spacing.page * 2,
    },
    header: {
      marginBottom: spacing.xxl,
      gap: spacing.lg,
    },
    headerRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      gap: spacing.lg,
    },
    title: {
      color: colors.text,
      fontSize: typography.heading1,
      fontWeight: "700",
    },
    subtitle: {
      color: colors.textMuted,
      marginTop: spacing.sm,
    },
    themeToggle: {
      alignItems: "flex-end",
    },
    toggleLabel: {
      color: colors.textMuted,
      marginBottom: spacing.xs,
      fontSize: typography.caption,
    },
    toggleButton: {
      width: 48,
      height: 32,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.border,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: colors.surface,
    },
    toggleButtonText: {
      color: colors.text,
      fontSize: typography.title,
    },
    createRow: {
      flexDirection: "row",
      gap: spacing.md,
    },
    input: {
      flex: 1,
      backgroundColor: colors.surface,
      borderRadius: 16,
      paddingHorizontal: spacing.xl,
      color: colors.text,
      height: 56,
    },
    startButtonContainer: {
      backgroundColor: colors.primary,
      borderRadius: 16,
      paddingHorizontal: spacing.xl,
      height: 56,
      justifyContent: "center",
    },
    startButtonText: {
      color: colors.surface,
      fontWeight: "700",
      fontSize: typography.body,
      textAlign: "center",
    },
    empty: {
      color: colors.textMuted,
      textAlign: "center",
      marginTop: spacing.xxl,
    },
    diceOverlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: "rgba(0,0,0,0.6)",
      justifyContent: "center",
      alignItems: "center",
    },
    diceDialog: {
      width: 220,
      borderRadius: 24,
      padding: spacing.xl,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: "center",
      gap: spacing.sm,
    },
    diceTitle: {
      color: colors.text,
      fontSize: typography.title,
      fontWeight: "700",
    },
    diceValue: {
      color: colors.primary,
      fontSize: 48,
      fontWeight: "800",
    },
    diceSubtitle: {
      color: colors.textMuted,
    },
    diceLottieWrapper: {
      marginVertical: spacing.sm,
    },
  });
