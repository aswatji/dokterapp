import React from "react";
import { ImageBackground, StyleSheet, Text, View } from "react-native";
import { CoverHospital } from "../../assets";
import ListHospital from "../../component/Molekul/ListHospital/ListHospital";
import { colors } from "../../util";

export default function Hospital() {
  return (
    <View style={styles.container}>
      <View style={styles.contain}>
        <ImageBackground source={CoverHospital} style={styles.background}>
          <Text style={styles.title}>Nearby Hospital</Text>
          <Text style={styles.subTitle}>3 Tersedia</Text>
        </ImageBackground>
        <View style={styles.contain}>
          <ListHospital
            nama="Rumah Sakit"
            jenis="Citra Bunga Merdeka"
            alamat="jalan Surya Sejahtera 20"
          />
          <ListHospital
            nama="Rumah Sakit Anak "
            jenis="Happy Family and Kids"
            alamat="jalan Surya Sejahtera 20"
          />
          <ListHospital
            nama="Rumah Sakit Jiwa"
            jenis="Citra Bunga Merdeka"
            alamat="jalan Surya Sejahtera 20"
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: colors.secondary, flex: 1 },
  background: {
    height: 240,
  },
  contain: {
    backgroundColor: colors.white,
    flex: 1,
    borderRadius: 20,
    marginTop: -20,
  },
  title: {
    fontSize: 20,
    fontFamily: "n6",
    color: colors.white,
    textAlign: "center",
    paddingTop: 40,
  },
  subTitle: {
    fontFamily: "n3",
    fontSize: 14,
    textAlign: "center",
    color: colors.white,
  },
});
