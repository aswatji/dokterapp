import { colors, fonts } from "@/src/util";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

interface Props {
  photo?: any;
  text?: string;
  date?: string;
}
export default function otherChat({ photo, text, date }: Props) {
  return (
    <View style={styles.container}>
      <Image source={{ uri: photo }} style={styles.avatar} />
      <View>
        <View style={styles.chatContainer}>
          <Text style={styles.text}>{text}</Text>
        </View>
        <Text style={styles.date}>{date}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 20, flexDirection: "row" },

  chatContainer: {
    padding: 12,
    // maxWidth: "80%",
    paddingRight: 18,
    backgroundColor: colors.primary,
    borderRadius: 10,
    borderBottomLeftRadius: 0,
  },
  text: {
    fontSize: 14,
    fontFamily: "n4",
    color: colors.white,
  },
  date: {
    fontSize: 11,
    fontFamily: "n4",
    color: colors.text.secondary,
    marginTop: 8,
  },
  avatar: {
    width: 35,
    height: 35,
    borderRadius: 35/2,
    alignSelf: "flex-end",
    margin: 4,
  },
});
