import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { Avatar } from "../ui/Avatar";
import type { Message } from "../../hooks/useChat";

interface ChatBubbleProps {
  message: Message;
}

export function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <View style={styles.userRow}>
        {message.imageUri && (
          <Image
            source={{ uri: message.imageUri }}
            style={styles.attachedImage}
            resizeMode="cover"
          />
        )}
        {message.content.trim().length > 0 && (
          <View style={styles.userBubble}>
            <Text style={styles.userText}>{message.content}</Text>
          </View>
        )}
      </View>
    );
  }

  // AI message — Claude-style: avatar left, clean text, no heavy border
  return (
    <View style={styles.aiRow}>
      <Avatar size="sm" />
      <View style={styles.aiBubble}>
        <Text style={styles.aiText}>{message.content}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // User message
  userRow: {
    alignItems: "flex-end",
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  attachedImage: {
    width: 200,
    height: 200,
    borderRadius: 14,
    marginBottom: 6,
  },
  userBubble: {
    backgroundColor: "#3D2E20",
    borderRadius: 18,
    borderBottomRightRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 10,
    maxWidth: "80%",
  },
  userText: {
    fontFamily: "DMSans_400Regular",
    fontSize: 15,
    lineHeight: 22,
    color: "#FDF0DC",
  },
  // AI message
  aiRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: 12,
    paddingHorizontal: 16,
    gap: 10,
  },
  aiBubble: {
    backgroundColor: "#F7F2E8",
    borderRadius: 18,
    borderBottomLeftRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 10,
    maxWidth: "80%",
    borderWidth: 1,
    borderColor: "#EDE5D3",
  },
  aiText: {
    fontFamily: "DMSans_400Regular",
    fontSize: 15,
    lineHeight: 22,
    color: "#3D2E20",
  },
});
