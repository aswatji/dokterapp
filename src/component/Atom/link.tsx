import React from "react";
import { Pressable, StyleSheet, Text, ViewStyle } from "react-native";

type titleProps = {
  title: string;
  fontSize?: number;
  onPress?: () => void;
  containerStyle?: ViewStyle;
};
export default function Link({
  title,
  fontSize,
  onPress,
  containerStyle,
}: titleProps) {
  return (
    <Pressable onPress={onPress} style={containerStyle}>
      <Text style={[styles.title, { fontSize }]}>{title} </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: "n4",
    color: "#7d8797",
  },
});
