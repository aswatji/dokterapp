import { PicNews1 } from "@/src/assets";
import { colors, fonts } from "@/src/util";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

interface PropsNews {
  title: string;
  time: string;
}

export default function NewsItemComponent(props: PropsNews) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.info}>{props.title}</Text>
        <Text style={styles.text}>{props.time}</Text>
      </View>
      <View>
        <Image source={PicNews1} style={styles.picture} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: 12,
    paddingTop: 16,
    paddingHorizontal: 16,
  },
  info: {
    maxWidth: 177,
    fontSize: 16,
    fontFamily: "n6",
    marginBottom: 4,
  },
  text: {
    fontFamily: "n4",
    fontSize: 12,
    color: colors.text.secondary,
  },
  picture: {
    width: 80,
    height: 60,
    borderRadius: 11,
  },
});
