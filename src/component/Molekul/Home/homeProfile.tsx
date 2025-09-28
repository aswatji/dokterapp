import { PhotoNull } from "@/src/assets";
import { colors, getData } from "@/src/util";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeProfile() {
  const router = useRouter();
  const [profile, setProfile] = useState({
    photo: PhotoNull,
    fullname: "",
    profession: "",
  });

  useFocusEffect(
    useCallback(() => {
      getData("user").then((res) => {
        const data = res;
        data.photo = { uri: res.photo };
        setProfile(data);
      });
    }, [])
  );

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => router.push("/Page/Profile/UserProfile")}
    >
      <Image source={profile.photo} style={styles.avatar} />
      <View style={styles.content}>
        <Text style={styles.text}>{profile.fullname}</Text>
        <Text style={styles.profession}>{profile.profession}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 46 / 2,
  },
  content: {
    textAlign: "center",
    justifyContent: "center",
    paddingLeft: 12,
  },
  text: {
    fontFamily: "n6",
    fontSize: 16,
    color: colors.text.primary,
  },
  profession: {
    fontSize: 12,
    fontFamily: "n4",
    color: colors.text.secondary,
  },
});
