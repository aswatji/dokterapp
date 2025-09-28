import { colors } from "@/src/util";
import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function loading() {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.primary} />
      <Text style={styles.text}>loading</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    width: "100%",
    backgroundColor: colors.loadingBackground,
  },
  text: { fontSize: 18, marginTop: 8, color: colors.primary },
});
