import { colors, fonts } from "@/src/util";
import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import ButtonSend from "./ButtonSend";

interface ButtonProps {
  onPress?: () => void;
  type?: "primary" | "secondary" | "btn_icon";
  title?: string;
  disable?: any;
}

export default function Button({
  type = "primary",
  title = "Button",
  onPress = () => {},
  disable,
}: ButtonProps) {
  if (type === "btn_icon") {
    return <ButtonSend disable={disable} onPress={onPress} />;
  }
  return (
    <TouchableOpacity
      style={[
        styles.containerprimary,
        type === "secondary" && styles.containersecondary,
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.textStylePrimary,
          type === "secondary" && styles.textStyleSecondary,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

// Style as functions for type safety

const styles = StyleSheet.create({
  containerprimary: {
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: colors.button.primary.background,
  },
  containersecondary: {
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: colors.button.secondary.background,
  },
  textStylePrimary: {
    fontSize: 16,
    textAlign: "center",
    fontFamily: "n9",
    color: colors.button.primary.text,
  },
  textStyleSecondary: {
    fontSize: 16,
    textAlign: "center",
    fontFamily: "n6",
    color: colors.button.secondary.text,
  },
  disablebg: {
    backgroundColor: colors.button.disable.background,
    paddingVertical: 10,
    borderRadius: 10,
  },
  disableText: {
    color: colors.button.disable.text,
    fontSize: 18,
    textAlign: "center",
    fontFamily: "n6",
  },
});
