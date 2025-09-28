import { colors, fonts } from "@/src/util";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { goBack } from "expo-router/build/global-state/routing";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

export default function HeaderDark() {
  const params = useLocalSearchParams();
  const route = useRouter();
  type DoctorParams = {
    fullName?: string;
    Universitas?: string;
    KategoriDokter?: string;
    AlamatRumahSakit?: string;
    No_Str?: string;
    photo?: string;
    uid?: string;
  };

  const { fullName, KategoriDokter, photo } = params as DoctorParams;
  return (
    <View style={styles.container}>
      <Ionicons
        name="arrow-back"
        size={24}
        color={"white"}
        onPress={() => goBack()}
      />
      <View style={styles.content}>
        <Text style={styles.title}>{fullName}</Text>
        <Text style={styles.desc}>{KategoriDokter}</Text>
      </View>

      <Image source={{ uri: photo }} style={styles.avatar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.secondary,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 20,
    paddingRight: 15,
    paddingVertical: 30,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  content: { flex: 1 },
  avatar: { width: 46, height: 46, borderRadius: 46 / 2 },
  title: {
    textAlign: "center",
    color: colors.white,
    fontSize: 20,
    fontFamily: "n6",
  },
  desc: {
    textAlign: "center",
    fontSize: 14,
    fontFamily: "n4",
    color: colors.text.secondary,
    marginTop: 6,
  },
});
