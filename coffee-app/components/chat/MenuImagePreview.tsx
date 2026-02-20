import React from "react";
import { View, Image, TouchableOpacity, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface MenuImagePreviewProps {
  uri: string;
  onRemove: () => void;
}

export function MenuImagePreview({ uri, onRemove }: MenuImagePreviewProps) {
  return (
    <View style={styles.container}>
      <View style={styles.preview}>
        <Image source={{ uri }} style={styles.image} resizeMode="cover" />
        <TouchableOpacity
          onPress={onRemove}
          style={styles.removeBtn}
          accessibilityLabel="Remove image"
        >
          <Ionicons name="close" size={12} color="#FDFAF5" />
        </TouchableOpacity>
        <View style={styles.label}>
          <Text style={styles.labelText}>Menu</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#EDE5D3",
  },
  preview: {
    position: "relative",
    alignSelf: "flex-start",
  },
  image: {
    width: 76,
    height: 76,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#EDE5D3",
  },
  removeBtn: {
    position: "absolute",
    top: -6,
    right: -6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#3D2E20",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "#FFFFFF",
  },
  label: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(30,18,8,0.55)",
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    paddingVertical: 3,
    alignItems: "center",
  },
  labelText: {
    fontFamily: "DMSans_500Medium",
    fontSize: 10,
    color: "#FDFAF5",
    letterSpacing: 0.5,
  },
});
