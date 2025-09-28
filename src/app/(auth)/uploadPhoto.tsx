import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { IconTambah, PhotoNull, Silang } from "../../assets";
import { Button, Gap, Header, Link } from "../../component";
import { PesanError } from "../../component/Molekul/Message/Message";
import { dbService } from "../../Config/supabaseService";
import { colors, storeData } from "../../util";

export default function UploadPhoto() {
  const { fullname, profession, uid } = useLocalSearchParams();
  const params = useLocalSearchParams();
  const router = useRouter();
  const [photoForDb, setPhotoForDb] = useState("");
  const [hasPhoto, setHasPhoto] = useState(false);
  const [image, setImage] = useState(PhotoNull);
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
      const source = result.assets && result.assets[0]?.uri;
      setPhotoForDb("data:image/jpeg;base64, " + result.assets[0].base64);
      setImage(source);
      setHasPhoto(true);
      console.log(result);
    }
  };
  const uploadAndContinue = async () => {
    try {
      await dbService.updateUser(uid as string, {
        photo: photoForDb,
      });
      const data = { ...params, photo: photoForDb };
      storeData("user", data);

      router.replace("/(tabs)/home");
    } catch (error) {
      console.error("Error updating user photo:", error);
      PesanError("Gagal mengupload foto. Silakan coba lagi.");
    }
  };
  return (
    <View style={styles.container}>
      <Header title=" Ubah Profile" />
      <View style={styles.content}>
        <View style={styles.profile}>
          <TouchableOpacity style={styles.avatarWrapper} onPress={pickImage}>
            <Image
              source={typeof image === "string" ? { uri: image } : image}
              style={styles.avatar}
            />
            {hasPhoto && <Silang style={styles.buttonPlus} />}
            {!hasPhoto && <IconTambah style={styles.buttonPlus} />}
          </TouchableOpacity>
          <View style={styles.text}>
            <Text style={styles.name}>{fullname}</Text>
            <Text style={styles.profession}>{profession}</Text>
          </View>
        </View>

        <View style={styles.textButton}>
          <Button
            disable={!hasPhoto}
            title="Upload and Continue"
            onPress={uploadAndContinue}
          />
          <Gap height={30} />
          <Link
            title="Lewati"
            fontSize={20}
            containerStyle={{ alignItems: "center" }}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    flex: 1,
  },
  profile: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  content: {
    paddingHorizontal: 40,
    flex: 1,
    justifyContent: "space-between",
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 110 / 2,
  },
  avatarWrapper: {
    width: 130,
    height: 130,
    borderRadius: 130 / 2,
    borderWidth: 1,
    color: "black",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPlus: {
    position: "absolute",
    bottom: 8,
    right: 6,
  },
  profession: {
    fontSize: 18,
    fontFamily: "n4",
    color: colors.text.secondary,
    marginTop: 4,
    textAlign: "center",
  },
  name: {
    fontSize: 24,
    color: colors.text.primary,
    fontFamily: "n6",
    textAlign: "center",
  },
  textButton: {
    flex: 1,
  },
  text: {
    justifyContent: "flex-start",
    alignItems: "center",
  },
});
