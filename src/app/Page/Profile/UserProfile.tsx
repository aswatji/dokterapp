import AsyncStorage from "@react-native-async-storage/async-storage";
import { goBack, push } from "expo-router/build/global-state/routing";
import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { EditProfile, PhotoNull } from "../../../assets";
import { Header, List, Menu } from "../../../component";
import { authService, dbService } from "../../../Config/supabaseService";
import { colors, getData } from "../../../util";

export default function UserProfile() {
  const [profile, setProfile] = useState({
    fullname: "",
    profession: "",
    photo: PhotoNull,
  });
  useEffect(() => {
    getData("user").then((res) => {
      const data = res;
      data.photo = { uri: res.photo };
      setProfile(data);
      console.log("ini data yang masuk", data);
    });
  }, []);
  const handleSignOut = async () => {
    try {
      // Get the current user
      const currentUser = await authService.getCurrentUser();
      const uid = currentUser ? currentUser.id : null;

      if (uid) {
        await dbService.updateUser(uid, { token: null });
      }
      await AsyncStorage.removeItem("token");
      await authService.signOut();

      // Arahkan ke halaman login atau splash setelah logout
      push("/(auth)/getStarted");
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Ubah Profile" />
      <View style={styles.Menu}>
        <Menu
          name={profile.fullname}
          desc={profile.profession}
          picture={profile.photo}
        />
      </View>

      <View style={styles.Setting}>
        <List
          nama="Edit Profile"
          desc="last update yesterday"
          icon={EditProfile}
          type="next"
          onPress={() => push("/Page/Profile/EditAkun")}
        />
        <List
          nama="Bahasa"
          desc="last update yesterday"
          icon="Bahasa"
          type="next"
          onPress={() => goBack}
        />
        <List
          nama="Edit Profile"
          desc="last update yesterday"
          icon="Star"
          type="next"
          onPress={() => goBack}
        />
        <List
          nama="Sign Out"
          desc="last update yesterday"
          icon="Help"
          type="next"
          onPress={handleSignOut}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    flex: 1,
    justifyContent: "space-between",
  },
  Setting: {
    flex: 1,
  },
  Menu: { flex: 1, justifyContent: "center", alignItems: "center" },
});
