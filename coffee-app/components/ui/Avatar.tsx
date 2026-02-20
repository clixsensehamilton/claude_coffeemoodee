import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface AvatarProps {
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: { container: 32, radius: 10, emoji: 16 },
  md: { container: 44, radius: 14, emoji: 22 },
  lg: { container: 60, radius: 18, emoji: 28 },
};

export function Avatar({ size = "md" }: AvatarProps) {
  const s = sizes[size];
  return (
    <View
      style={[
        styles.container,
        {
          width: s.container,
          height: s.container,
          borderRadius: s.radius,
        },
      ]}
    >
      <Text style={{ fontSize: s.emoji, lineHeight: s.emoji + 4 }}>☕</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FDF0DC",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E8C080",
  },
});
