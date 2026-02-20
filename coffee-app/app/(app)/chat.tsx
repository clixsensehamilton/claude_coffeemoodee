import React, { useRef } from "react";
import { View, FlatList, Text, SafeAreaView, StyleSheet } from "react-native";
import { useChat, type Message } from "../../hooks/useChat";
import { useAuth } from "../../hooks/useAuth";
import { ChatBubble } from "../../components/chat/ChatBubble";
import { ChatInput } from "../../components/chat/ChatInput";
import { Avatar } from "../../components/ui/Avatar";
import { LoadingDots } from "../../components/ui/LoadingDots";

export default function ChatScreen() {
  const { user } = useAuth();
  const userId = user?.uid ?? "guest";
  const { messages, loading, error, send } = useChat(userId);
  const listRef = useRef<FlatList<Message>>(null);

  function scrollToBottom() {
    if (listRef.current && messages.length > 0) {
      listRef.current.scrollToEnd({ animated: true });
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-surface">
      {/* Header — clean, minimal, like Claude */}
      <View style={styles.header}>
        <Avatar size="sm" />
        <View className="flex-1">
          <Text style={styles.headerTitle}>CoffeeMoodee</Text>
          <Text style={styles.headerSubtitle}>AI Coffee Connoisseur</Text>
        </View>
        <View style={styles.statusDot} />
      </View>

      {/* Message list */}
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ChatBubble message={item} />}
        contentContainerStyle={{ paddingTop: 16, paddingBottom: 8 }}
        onContentSizeChange={scrollToBottom}
        onLayout={scrollToBottom}
        showsVerticalScrollIndicator={false}
      />

      {/* Typing indicator */}
      {loading && (
        <View className="flex-row items-center mb-2 px-4 gap-3">
          <Avatar size="sm" />
          <View style={styles.typingBubble}>
            <LoadingDots />
          </View>
        </View>
      )}

      {/* Error */}
      {error && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {/* Input */}
      <ChatInput onSend={send} disabled={loading} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#EDE5D3",
    gap: 10,
  },
  headerTitle: {
    fontFamily: "Lora_700Bold",
    fontSize: 17,
    color: "#1E1208",
    letterSpacing: -0.2,
  },
  headerSubtitle: {
    fontFamily: "DMSans_400Regular",
    fontSize: 11,
    color: "#9B8B75",
    marginTop: 1,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#4A7C59",
  },
  typingBubble: {
    backgroundColor: "#F7F2E8",
    borderRadius: 18,
    borderTopLeftRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  errorBanner: {
    marginHorizontal: 16,
    marginBottom: 8,
    backgroundColor: "#FFF0F0",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#F5C5C5",
  },
  errorText: {
    fontFamily: "DMSans_400Regular",
    fontSize: 13,
    color: "#C0392B",
    textAlign: "center",
  },
});
