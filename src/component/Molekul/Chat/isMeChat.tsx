import { colors, fonts } from "@/src/util";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface propsIsMe {
  text?: string;
  date?: string;
}

export default function isMeChat({ text, date }: propsIsMe) {
  return (
    <View style={styles.container}>
      <View style={styles.chatContainer}>
        <Text style={styles.text}>{text}</Text>
      </View>
      <Text style={styles.date}>{date}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 20, alignItems: "flex-end" },
  chatContainer: {
    padding: 12,
    maxWidth: "70%",
    paddingRight: 18,
    backgroundColor: colors.cardLight,
    borderRadius: 10,
    borderBottomRightRadius: 0,
  },
  text: {
    fontSize: 14,
    fontFamily: "n4",
    color: colors.text.primary,
  },
  date: {
    fontSize: 11,
    fontFamily: "n4",
    color: colors.text.secondary,
    marginTop: 8,
  },
});
