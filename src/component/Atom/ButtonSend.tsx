import { ChatNoSend, ChatSend } from "@/src/assets";
import { colors } from "@/src/util";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

interface props {
  disable?: boolean;
  onPress?: () => void;
}
export default function ButtonSend(props: props) {
  if (props.disable) {
    return (
      <View style={[styles.button, props.disable && styles.buttonSend]}>
        {props.disable && <ChatNoSend style={styles.send} />}
      </View>
    );
  }
  return (
    <TouchableOpacity
      style={[styles.button, props.disable && styles.buttonSend]}
      onPress={props.onPress}
    >
      {!props.disable && <ChatSend style={styles.send} />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: colors.terti,
  },
  send: {
    marginVertical: 3,
    marginHorizontal: 8,
  },
  buttonSend: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: colors.border,
  },
});
