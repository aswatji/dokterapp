import {
  iconDokterBedah,
  iconDokterInterna,
  iconDokterKandungan,
  iconDokterPsikiater,
  iconDokterUmum,
} from "@/src/assets";
import { colors } from "@/src/util";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";

interface DoctorCategoryProps {
  category: string;
  onPress: () => void;
}

export default function DoctorCategory({
  category,
  onPress,
}: DoctorCategoryProps) {
  const getIcon = () => {
    switch (category) {
      case "Dokter Umum":
        return iconDokterUmum;
      case "Dokter Bedah":
        return iconDokterBedah;
      case "Dokter Interna":
        return iconDokterInterna;
      case "psikiater":
        return iconDokterPsikiater;
      case "Dokter Kandungan":
        return iconDokterKandungan;
      default:
        return iconDokterUmum;
    }
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress} /* You may want to use TouchableOpacity for onPress */
    >
      <Image source={getIcon()} style={styles.icon} />
      <Text style={styles.label}>Saya butuh</Text>
      <Text>{category}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: colors.cardLight,
    alignSelf: "flex-start",
    borderRadius: 10,
    marginRight: 10,
    width: 100,
    height: 130,
  },
  icon: { height: 40, width: 40, borderRadius: 40 / 2, marginBottom: 28 },
  label: {
    fontSize: 12,
    fontFamily: "n3",
    color: colors.text.primary,
  },
});
