import { colors } from "@/src/util";
import { Ionicons } from "@expo/vector-icons";
import { goBack } from "expo-router/build/global-state/routing";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Gap from "../../Atom/Gap";
import HeaderDark from "./HeaderDark";

interface haederProps {
  title?: string;
  type?: string;
}

export default function Header({ title, type }: haederProps) {
  if (type === "dark-Profile") {
    return <HeaderDark />;
  }
  return (
    <View style={[styles.container, type === "dark" && styles.containerDark]}>
      <TouchableOpacity>
        <Ionicons
          name="arrow-back"
          size={24}
          color={type === "dark" ? colors.white : "black"}
          onPress={() => goBack()}
        />
      </TouchableOpacity>
      <Text
        style={[
          styles.text,
          { color: type === "dark" ? colors.white : colors.text.primary },
        ]}
      >
        {title}
      </Text>
      <Gap width={24} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    paddingVertical: 30,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    borderBottomRightRadius: 0,
    borderBottomLeftRadius: 0,
  },
  containerDark: {
    backgroundColor: colors.secondary,
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20,
  },
  text: {
    flex: 1,
    textAlign: "center",
    fontSize: 20,
    fontFamily: "n7",
    textTransform: "capitalize",
  },
});
