import { colors } from "@/src/util";
import React, { useState } from "react";
import { Text, TextInput, TextInputProps, View } from "react-native";

interface InputProps extends TextInputProps {
  title: string;
  secureTextEntry?: boolean;
  disable?: boolean;
}

export default function Input({
  title,
  secureTextEntry = false,
  value,
  onChangeText,
  disable = false,
}: InputProps): React.JSX.Element {
  const [border, setBorder] = useState(colors.border);
  const onFocusForm = () => {
    setBorder(colors.terti);
  };
  const onBlurForm = () => {
    setBorder(colors.border);
  };
  return (
    <View>
      <Text style={styles.label}>{title}</Text>
      <TextInput
        style={[
          styles.input(border),
          { color: "#222", backgroundColor: disable ? "#f0f0f0" : "#fff" },
          disable && { textDecorationLine: "line-through" },
        ]}
        secureTextEntry={secureTextEntry}
        onFocus={onFocusForm}
        onBlur={onBlurForm}
        value={value}
        onChangeText={onChangeText}
        editable={!disable}
        selectTextOnFocus={!disable}
      />
    </View>
  );
}

const styles = {
  input: (borderColor: string) => ({
    borderWidth: 1,
    borderColor: borderColor,
    borderRadius: 10,
    padding: 12,
  }),
  label: {
    fontSize: 16,
    color: "#7d8797",
    marginBottom: 6,
    fontFamily: "n4",
  },
};
