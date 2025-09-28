import { colors, fonts } from "@/src/util";
import React, { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";
import Button from "../../Atom/button";

interface Props {
  value?: string;
  onChangeText?: (text: string) => void;
  onPress?: () => void;
}

export default function InputChat(props: Props) {
  const [disable, setDisable] = useState(true);

  const handleChangeText = (text: string) => {
    props.onChangeText?.(text);
    setDisable(!text?.trim());
  };
  const handleSend = () => {
    props.onPress?.(); // atau logika kirim pesan kamu
    props.onChangeText?.(""); // kosongkan input lewat props
    setDisable(true); // disable tombol karena input kosong
  };

  return (
    <View style={styles.containter}>
      <TextInput
        placeholder="Tulis Pesan Anda"
        placeholderTextColor={colors.text.secondary} // tambahkan ini untuk atur warna placeholder
        value={props.value}
        onChangeText={handleChangeText}
        onFocus={() => {}}
        onBlur={() => {}}
        multiline
        style={styles.input}
      />
      <Button type="btn_icon" disable={disable} onPress={handleSend} />
    </View>
  );
}

const styles = StyleSheet.create({
  containter: {
    flexDirection: "row",
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.border,
    flex: 1,
    marginRight: 10,
    borderRadius: 10,
    color: colors.text.primary,
    fontFamily: "n4",
    fontSize: 14,
  },
});
