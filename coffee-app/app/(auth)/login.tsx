import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../../hooks/useAuth";

export default function LoginScreen() {
  const { signInWithGoogle, signingIn, request } = useAuth();
  const router = useRouter();

  async function handleGoogleSignIn() {
    try {
      await signInWithGoogle();
      router.replace("/(app)/chat");
    } catch {}
  }

  return (
    <View className="flex-1 bg-surface items-center justify-center px-8">

      {/* Brand mark */}
      <View className="items-center mb-16">
        <View className="w-20 h-20 rounded-3xl bg-amber-pale items-center justify-center mb-6"
          style={{ borderWidth: 1, borderColor: "#E8C080" }}>
          <Text style={{ fontSize: 36 }}>☕</Text>
        </View>
        <Text style={[styles.brandName, { color: "#1E1208" }]}>
          CoffeeMoodee
        </Text>
        <Text style={[styles.tagline, { color: "#9B8B75" }]}>
          Your AI coffee companion
        </Text>
      </View>

      {/* Sign-in area */}
      <View className="w-full max-w-xs items-center">
        <TouchableOpacity
          onPress={handleGoogleSignIn}
          disabled={signingIn || !request}
          activeOpacity={0.75}
          style={[
            styles.googleButton,
            { opacity: signingIn || !request ? 0.5 : 1 },
          ]}
        >
          {signingIn ? (
            <ActivityIndicator color="#C47A2B" />
          ) : (
            <View className="flex-row items-center gap-3">
              {/* Google G */}
              <View style={styles.googleIcon}>
                <Text style={styles.googleLetter}>G</Text>
              </View>
              <Text style={styles.googleLabel}>Continue with Google</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Divider hint */}
        <View className="flex-row items-center gap-3 mt-8 w-full">
          <View className="flex-1 h-px bg-sand-200" />
          <Text style={[styles.caption, { color: "#BFB09A" }]}>
            Sign in to save your history
          </Text>
          <View className="flex-1 h-px bg-sand-200" />
        </View>
      </View>

      {/* Footer */}
      <View className="absolute bottom-10 items-center">
        <Text style={[styles.caption, { color: "#D9CCBA" }]}>
          Powered by GPT-4o Vision
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  brandName: {
    fontFamily: "Lora_700Bold",
    fontSize: 30,
    letterSpacing: -0.5,
    marginBottom: 6,
  },
  tagline: {
    fontFamily: "DMSans_400Regular",
    fontSize: 15,
    letterSpacing: 0.1,
  },
  googleButton: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "#EDE5D3",
    shadowColor: "#1E1208",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  googleIcon: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#F7F2E8",
    alignItems: "center",
    justifyContent: "center",
  },
  googleLetter: {
    fontFamily: "DMSans_700Bold",
    fontSize: 15,
    color: "#3D2E20",
  },
  googleLabel: {
    fontFamily: "DMSans_500Medium",
    fontSize: 15,
    color: "#3D2E20",
    letterSpacing: 0.1,
  },
  caption: {
    fontFamily: "DMSans_400Regular",
    fontSize: 12,
  },
});
