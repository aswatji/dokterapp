import { Bintang } from "@/src/assets";
import { colors } from "@/src/util";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface PropsRatedDoctor {
  onPress?: () => void;
  name?: string;
  desc?: string;
  IconDoctor?: any;
}
export default function RatedDoctor(props: PropsRatedDoctor) {
  return (
    <TouchableOpacity style={styles.container} onPress={props.onPress}>
      <View>
        <Image source={props.IconDoctor} style={styles.avatar} />
      </View>

      <View style={styles.label}>
        <Text style={styles.name}>{props.name}</Text>
        <Text style={styles.Profession}>{props.desc}</Text>
      </View>
      <View style={styles.rate}>
        <Bintang />
        <Bintang />
        <Bintang />
        <Bintang />
        <Bintang />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  label: { flex: 1, marginTop: 4 },
  name: { fontSize: 16, fontFamily: "n6" },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 50 / 2,
    marginBottom: 12,
    marginRight: 12,
  },
  rate: { flexDirection: "row", marginTop: 8 },
  Profession: {
    fontSize: 12,
    fontFamily: "n4",
    color: colors.text.primary,
  },
});
