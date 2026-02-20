import React, { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { MenuImageButton } from "./MenuImageButton";
import { MenuImagePreview } from "./MenuImagePreview";

interface ChatInputProps {
  onSend: (text: string, imageUri?: string, imageBase64?: string) => void;
  disabled?: boolean;
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [text, setText] = useState("");
  const [imageUri, setImageUri] = useState<string | undefined>();
  const [imageBase64, setImageBase64] = useState<string | undefined>();

  function handleSend() {
    if (!text.trim() && !imageUri) return;
    onSend(text, imageUri, imageBase64);
    setText("");
    setImageUri(undefined);
    setImageBase64(undefined);
  }

  function handleKeyPress(e: any) {
    if (Platform.OS === "web" && e.nativeEvent.key === "Enter" && !e.nativeEvent.shiftKey) {
      e.preventDefault?.();
      handleSend();
    }
  }

  const canSend = !disabled && (text.trim().length > 0 || !!imageUri);

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined}>
      {imageUri && (
        <MenuImagePreview
          uri={imageUri}
          onRemove={() => { setImageUri(undefined); setImageBase64(undefined); }}
        />
      )}
      <View style={styles.container}>
        <View style={styles.inputRow}>
          <MenuImageButton onImageSelected={(uri, b64) => { setImageUri(uri); setImageBase64(b64); }} />
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder={Platform.OS === "web" ? "Message CoffeeMoodee… (↵ to send)" : "Message CoffeeMoodee…"}
            placeholderTextColor="#BFB09A"
            multiline
            style={styles.input}
            editable={!disabled}
            onKeyPress={handleKeyPress}
            blurOnSubmit={false}
          />
          <TouchableOpacity
            onPress={handleSend}
            disabled={!canSend}
            style={[styles.sendBtn, canSend ? styles.sendBtnActive : styles.sendBtnInactive]}
            accessibilityLabel="Send"
          >
            <Ionicons name="arrow-up" size={17} color={canSend ? "#FDFAF5" : "#BFB09A"} />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#EDE5D3",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: "#F7F2E8",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#EDE5D3",
    paddingRight: 6,
    paddingLeft: 2,
    paddingVertical: 4,
    gap: 4,
  },
  input: {
    flex: 1,
    fontFamily: "DMSans_400Regular",
    fontSize: 15,
    color: "#1E1208",
    paddingHorizontal: 8,
    paddingVertical: 6,
    maxHeight: 110,
    lineHeight: 21,
  },
  sendBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  sendBtnActive: {
    backgroundColor: "#C47A2B",
  },
  sendBtnInactive: {
    backgroundColor: "#EDE5D3",
  },
});
