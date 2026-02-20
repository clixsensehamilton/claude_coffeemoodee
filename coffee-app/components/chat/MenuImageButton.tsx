import React from "react";
import { TouchableOpacity, Alert, ActionSheetIOS, Platform, StyleSheet } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";

interface MenuImageButtonProps {
  onImageSelected: (uri: string, base64: string) => void;
}

export function MenuImageButton({ onImageSelected }: MenuImageButtonProps) {
  async function pickImage(source: "camera" | "library") {
    if (Platform.OS !== "web") {
      const perm =
        source === "camera"
          ? await ImagePicker.requestCameraPermissionsAsync()
          : await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!perm.granted) {
        Alert.alert("Permission needed", "Please allow access to continue.");
        return;
      }
    }

    const result =
      source === "camera"
        ? await ImagePicker.launchCameraAsync({ mediaTypes: ["images"], quality: 0.7, base64: true })
        : await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images"], quality: 0.7, base64: true });

    if (!result.canceled && result.assets[0]?.base64) {
      onImageSelected(result.assets[0].uri, result.assets[0].base64);
    }
  }

  function handlePress() {
    if (Platform.OS === "web") { pickImage("library"); return; }
    if (Platform.OS === "ios") {
      ActionSheetIOS.showActionSheetWithOptions(
        { options: ["Take Photo", "Choose from Library", "Cancel"], cancelButtonIndex: 2 },
        (i) => { if (i === 0) pickImage("camera"); else if (i === 1) pickImage("library"); }
      );
    } else {
      Alert.alert("Attach Menu", "", [
        { text: "Take Photo", onPress: () => pickImage("camera") },
        { text: "Choose from Library", onPress: () => pickImage("library") },
        { text: "Cancel", style: "cancel" },
      ]);
    }
  }

  return (
    <TouchableOpacity onPress={handlePress} style={styles.btn} accessibilityLabel="Attach menu photo">
      <Ionicons name="image-outline" size={22} color="#9B8B75" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 2,
  },
});
