import { useRoute } from "@react-navigation/native";
import { replace } from "expo-router/build/global-state/routing";
import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { Button, Gap, Header, Input, Menu } from "../../../component";
import { showError } from "../../../component/Molekul/Message/Message";
import { authService, dbService } from "../../../Config/supabaseService";
import { getData, storeData } from "../../../util";

export default function EditAkun() {
  const router = useRoute();
  const [profile, setProfile] = useState<{
    fullname: string;
    profession: string;
    email: string;
    photo: string | { uri: string };
    uid: string;
  }>({
    fullname: "",
    profession: " ",
    email: "",
    photo: " IlnullPhoto",
    uid: "",
  });
  const [password, setPassword] = useState<string>("");
  useEffect(() => {
    getData("user").then((res) => {
      const data = res;
      data.photo = { uri: res.photo };
      setProfile(data);
    });
  }, []);

  const changeText = (key: keyof typeof profile, value: string) => {
    setProfile({
      ...profile,
      [key]: value,
    });
  };

  const handleChangePhoto = (newPhoto: any) => {
    setProfile({ ...profile, photo: newPhoto });
  };
  const handleUpdate = async () => {
    console.log("password baru", password);
    if (password.length > 0 && password.length < 6) {
      showError("Password Kurang dari 6 Karakter");
      return;
    }
    try {
      if (password.length >= 6) {
        await updatePasswordUser();
      }
      await updateProfileData();
      replace("/(tabs)/home");
    } catch (err) {
      showError(err);
    }
  };
  const updatePasswordUser = async () => {
    try {
      await authService.updatePassword(password);
    } catch (err: any) {
      showError(err.message);
    }
  };

  const updateProfileData = async () => {
    try {
      const photoString =
        typeof profile.photo === "object" && profile.photo.uri
          ? profile.photo.uri
          : profile.photo;
      const data = {
        ...profile,
        photo: photoString,
      };
      await dbService.updateUser(data.uid, data);
      storeData("user", data);
    } catch (err: any) {
      showError(err.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
      <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
        <Header title="Edit Profile" type="" />
        <View style={styles.content}>
          <Menu
            silang
            picture={profile.photo}
            onChangePhoto={handleChangePhoto}
          />
          <Gap height={24} />
          <Input
            title="Full Name"
            value={profile.fullname}
            onChangeText={(value) => changeText("fullname", value)}
          />
          <Gap height={24} />
          <Input
            title="Pekerjaan"
            value={profile.profession}
            onChangeText={(value) => changeText("profession", value)}
          />
          <Gap height={24} />
          <Input title="Email Address" value={profile.email} disable />
          <Gap height={24} />
          <Input
            title="Password"
            secureTextEntry={true}
            value={password}
            onChangeText={(value) => setPassword(value)}
          />
          <Gap height={40} />
          <Button title="Save Profile" onPress={handleUpdate} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  content: { padding: 40 },
});
