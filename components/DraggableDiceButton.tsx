import { useCallback, useMemo, useRef } from "react";
import {
  Animated,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
} from "react-native";

import { useTheme } from "@/hooks/useTheme";
import { spacing } from "@/theme/spacing";

const BUTTON_SIZE = 64;

export type DraggableDiceButtonProps = {
  onRoll?: (value: number) => void;
};

export const DraggableDiceButton = ({ onRoll }: DraggableDiceButtonProps) => {
  const { colors } = useTheme();
  const translate = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const scale = useRef(new Animated.Value(1)).current;

  const rollDice = useCallback(() => {
    const next = Math.floor(Math.random() * 6) + 1;
    onRoll?.(next);
    Animated.sequence([
      Animated.spring(scale, {
        toValue: 1.15,
        useNativeDriver: true,
        speed: 12,
      }),
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
        speed: 12,
      }),
    ]).start();
  }, [onRoll, scale]);

  const responder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderGrant: () => {
          translate.setOffset({ x: translate.x._value, y: translate.y._value });
          translate.setValue({ x: 0, y: 0 });
        },
        onPanResponderMove: Animated.event(
          [null, { dx: translate.x, dy: translate.y }],
          { useNativeDriver: false },
        ),
        onPanResponderRelease: (_, gestureState) => {
          translate.flattenOffset();
          const isTap =
            Math.abs(gestureState.dx) < 6 && Math.abs(gestureState.dy) < 6;
          if (isTap) {
            rollDice();
          }
        },
      }),
    [rollDice, translate],
  );

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderColor: colors.primary,
          transform: [...translate.getTranslateTransform(), { scale }],
        },
      ]}
      {...responder.panHandlers}
    >
      <Pressable style={styles.pressArea} onPress={rollDice} hitSlop={10}>
        <Text style={[styles.icon, { color: colors.primary }]}>🎲</Text>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: spacing.page,
    right: spacing.page,
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
  },
  pressArea: {
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: "100%",
  },
  icon: {
    fontSize: 20,
  },
});
