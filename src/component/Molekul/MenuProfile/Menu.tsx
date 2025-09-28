import { PhotoNull } from "@/src/assets";
import IconSilang from "@/src/assets/icon/IconSilang";
import { colors, fonts } from "@/src/util";
import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { PesanError } from "../Message/Message";

interface PropsMenu {
  picture?: any;
  update?: string;
  name?: string;
  desc?: string;
  silang?: boolean;
  onChangePhoto?: (photo: string) => void;
}

export default function Menu(props: PropsMenu) {
  const [image, setImage] = useState(PhotoNull);
  // const [photoForDb, setPhotoForDb] = useState("");
  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      alert("Izin akses galeri diperlukan untuk memilih foto.");
      return;
    }
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images", "videos"],
      allowsEditing: true,
      base64: true,
      quality: 0.5,
      aspect: [1, 1],
    });
    if (result.canceled) {
      PesanError("Anda belum memilih foto.");
      return;
    } else {
      const newPhoto = "data:image/jpeg;base64, " + result.assets[0].base64;
      setImage(newPhoto);
      props.onChangePhoto && props.onChangePhoto(newPhoto);
    }
  };
  return (
    <View style={styles.container}>
      <View style={styles.avatarWrapper}>
        <Image
          source={typeof image === "string" ? { uri: image } : props.picture}
          style={styles.avatar}
        />
        {props.silang && (
          <TouchableOpacity style={styles.silang} onPress={pickImage}>
            <IconSilang />
          </TouchableOpacity>
        )}
      </View>
      {props.name && (
        <>
          <Text style={styles.nama}>{props.name}</Text>
          <Text style={styles.desc}> {props.desc}</Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { justifyContent: "center", alignItems: "center" },
  avatar: { width: 110, height: 110, borderRadius: 110 / 2 },
  avatarWrapper: {
    width: 130,
    height: 130,
    borderRadius: 130 / 2,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  nama: {
    fontSize: 20,
    fontFamily: "n6",
    color: colors.text.primary,
  },
  desc: {
    fontSize: 16,
    fontFamily: "n4",
    color: colors.text.secondary,
  },
  silang: {
    position: "absolute",
    bottom: 1,
    right: 2,
  },
});
