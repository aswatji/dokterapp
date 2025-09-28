import { colors, fonts } from "@/src/util";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
interface propProfileItem {
  nama?: string;
  desc?: string;
}

export default function ProfileItem({ nama, desc }: propProfileItem) {
  return (
    <View>
      <Text style={styles.text1}>{nama}</Text>
      <Text style={styles.text2}>{desc}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  text1: {
    fontSize: 14,
    fontFamily: "n4",
    marginBottom: -10,
    color: colors.text.secondary,
    marginTop: 26,
  },
  text2: {
    fontSize: 14,
    fontFamily: "n4",
    paddingVertical: 16,
    color: colors.text.primary,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
});
