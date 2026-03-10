import React from "react";
import {
  Button,
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { router } from "expo-router";

export default function EquipmentsPage() {
  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <Text style={{ color: "white" }}>EquipmentsPage</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#030712",
    paddingHorizontal: 16,
    direction: "rtl",
  },
});
