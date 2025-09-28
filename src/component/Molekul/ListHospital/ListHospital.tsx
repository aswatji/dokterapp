import { GambarRumahSakit } from "@/src/assets";
import { colors } from "@/src/util";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

interface props {
  nama: string;
  jenis: string;
  alamat: string;
}

export default function ListHospital(props: props) {
  return (
    <View style={styles.container}>
      <Image source={GambarRumahSakit} style={styles.avatar} />
      <View style={styles.content}>
        <Text style={styles.title}>{props.nama}</Text>
        <Text style={styles.title}>{props.jenis}</Text>
        <Text style={styles.jalan}>{props.alamat}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    color: colors.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 19,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  content: {
    flex: 1,
  },
  title: { fontSize: 16, fontFamily: "n4" },

  avatar: { width: 80, height: 60, marginRight: 16 },
  jalan: {
    marginTop: 6,
    fontSize: 12,
    fontFamily: "n2",
    color: colors.text.secondary,
  },
});
