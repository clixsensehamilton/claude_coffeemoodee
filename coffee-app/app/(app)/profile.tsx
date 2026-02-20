import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  ScrollView,
  Image,
  Platform,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../../hooks/useAuth";
import { useChat } from "../../hooks/useChat";
import { clearHistory } from "../../services/storage";
import { Avatar } from "../../components/ui/Avatar";

export default function ProfileScreen() {
  const { user, signOut } = useAuth();
  const userId = user?.uid ?? "guest";
  const { clearChat } = useChat(userId);
  const router = useRouter();
  const [clearing, setClearing] = useState(false);

  async function handleClearHistory() {
    const confirmed =
      Platform.OS === "web"
        ? window.confirm("Clear all conversation history? This cannot be undone.")
        : await new Promise<boolean>((resolve) =>
            Alert.alert(
              "Clear History",
              "This will delete your entire conversation history.",
              [
                { text: "Cancel", style: "cancel", onPress: () => resolve(false) },
                { text: "Clear", style: "destructive", onPress: () => resolve(true) },
              ]
            )
          );
    if (!confirmed) return;
    setClearing(true);
    await clearHistory(userId);
    clearChat();
    setClearing(false);
  }

  async function handleSignOut() {
    const confirmed =
      Platform.OS === "web"
        ? window.confirm("Sign out?")
        : await new Promise<boolean>((resolve) =>
            Alert.alert("Sign Out", "Are you sure?", [
              { text: "Cancel", style: "cancel", onPress: () => resolve(false) },
              { text: "Sign Out", style: "destructive", onPress: () => resolve(true) },
            ])
          );
    if (!confirmed) return;
    await signOut();
    router.replace("/(auth)/login");
  }

  return (
    <SafeAreaView className="flex-1 bg-surface">
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* User card */}
        <View style={styles.userCard}>
          <View style={styles.avatarWrapper}>
            {user?.photoURL ? (
              <Image source={{ uri: user.photoURL }} style={styles.avatar} />
            ) : (
              <Avatar size="lg" />
            )}
            {/* Google badge */}
            <View style={styles.googleBadge}>
              <Text style={styles.googleBadgeText}>G</Text>
            </View>
          </View>
          <View className="flex-1">
            <Text style={styles.userName}>
              {user?.displayName ?? "Coffee Lover"}
            </Text>
            <Text style={styles.userEmail}>{user?.email ?? ""}</Text>
          </View>
        </View>

        {/* Section: Conversation */}
        <Text style={styles.sectionLabel}>CONVERSATION</Text>
        <View style={styles.card}>
          <SettingsRow
            icon="trash-outline"
            label="Clear History"
            sublabel="Removes all messages from this device"
            onPress={handleClearHistory}
            disabled={clearing}
          />
        </View>

        {/* Section: Account */}
        <Text style={styles.sectionLabel}>ACCOUNT</Text>
        <View style={styles.card}>
          <SettingsRow
            icon="log-out-outline"
            label="Sign Out"
            onPress={handleSignOut}
            destructive
          />
        </View>

        {/* Footer */}
        <View className="items-center py-10">
          <Text style={{ fontFamily: "Lora_400Regular", fontSize: 22, color: "#D9CCBA" }}>
            ☕
          </Text>
          <Text style={styles.footerText}>CoffeeMoodee v1.0</Text>
          <Text style={[styles.footerText, { color: "#D9CCBA", marginTop: 2 }]}>
            Powered by GPT-4o Vision
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function SettingsRow({
  icon,
  label,
  sublabel,
  onPress,
  disabled,
  destructive,
}: {
  icon: any;
  label: string;
  sublabel?: string;
  onPress: () => void;
  disabled?: boolean;
  destructive?: boolean;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.65}
      style={[styles.row, { opacity: disabled ? 0.5 : 1 }]}
    >
      <View style={styles.rowIcon}>
        <Ionicons
          name={icon}
          size={18}
          color={destructive ? "#C0392B" : "#7A6958"}
        />
      </View>
      <View className="flex-1">
        <Text style={[styles.rowLabel, destructive && { color: "#C0392B" }]}>
          {label}
        </Text>
        {sublabel && <Text style={styles.rowSublabel}>{sublabel}</Text>}
      </View>
      {!destructive && (
        <Ionicons name="chevron-forward" size={16} color="#D9CCBA" />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#EDE5D3",
  },
  headerTitle: {
    fontFamily: "Lora_700Bold",
    fontSize: 22,
    color: "#1E1208",
  },
  userCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 8,
    borderRadius: 16,
    padding: 16,
    gap: 14,
    borderWidth: 1,
    borderColor: "#EDE5D3",
  },
  avatarWrapper: {
    position: "relative",
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "#EDE5D3",
  },
  googleBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#EDE5D3",
  },
  googleBadgeText: {
    fontFamily: "DMSans_700Bold",
    fontSize: 11,
    color: "#3D2E20",
  },
  userName: {
    fontFamily: "DMSans_700Bold",
    fontSize: 16,
    color: "#1E1208",
  },
  userEmail: {
    fontFamily: "DMSans_400Regular",
    fontSize: 13,
    color: "#9B8B75",
    marginTop: 2,
  },
  sectionLabel: {
    fontFamily: "DMSans_500Medium",
    fontSize: 11,
    color: "#BFB09A",
    letterSpacing: 1.2,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 8,
  },
  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#EDE5D3",
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  rowIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#F7F2E8",
    alignItems: "center",
    justifyContent: "center",
  },
  rowLabel: {
    fontFamily: "DMSans_500Medium",
    fontSize: 15,
    color: "#3D2E20",
  },
  rowSublabel: {
    fontFamily: "DMSans_400Regular",
    fontSize: 12,
    color: "#9B8B75",
    marginTop: 1,
  },
  footerText: {
    fontFamily: "DMSans_400Regular",
    fontSize: 12,
    color: "#BFB09A",
    marginTop: 4,
  },
});
