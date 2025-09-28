import { Bahasa, EditProfile, Help, Star } from "@/src/assets";
import { colors } from "@/src/util";
import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface props {
  picture?: any;
  nama: string;
  desc: string;
  type: string;
  onPress: () => void;
  icon?: string;
}

export default function List(props: props) {
  const getIcon = () => {
    switch (props.icon) {
      case "EditProfile":
        return EditProfile;
      case "Bahasa":
        return Bahasa;
      case "Star":
        return Star;
      case "Help":
        return Help;
      default:
        return EditProfile;
    }
  };
  return (
    <TouchableOpacity style={styles.container} onPress={props.onPress}>
      <View style={styles.wrapper}>
        <Image
          source={props.picture ? props.picture : getIcon()}
          style={props.picture ? styles.icon : styles.icon2}
        />
      </View>
      <View style={styles.messege}>
        <Text style={styles.namadokter}>{props.nama} </Text>
        <Text style={styles.chat}>{props.desc}</Text>
      </View>
      <View style={styles.buttonFoward}>
        {props.type === "next" && (
          <MaterialIcons
            name="arrow-forward-ios"
            size={15}
            color={colors.secondary}
          />
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: 20,
    alignItems: "center",
  },
  buttonFoward: { marginRight: 20, marginTop: 5 },
  wrapper: { paddingHorizontal: 16 },
  icon: {
    width: 46,
    height: 46,
    borderRadius: 46 / 2,
    marginRight: 1,
    marginTop: 11,
  },
  chat: {
    fontSize: 12,
    fontFamily: "n3",
    color: colors.text.secondary,
  },
  messege: { flex: 1, paddingTop: 11 },
  namadokter: {
    fontSize: 16,
    fontFamily: "n4",
    color: colors.text.primary,
  },
  icon2: {
    width: 30,
    height: 30,
    marginTop: 11,
  },
});
