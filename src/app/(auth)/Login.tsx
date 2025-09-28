import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Logo } from "../../assets";
import { Button, Gap, Header, Input, Link, Loading } from "../../component";
import { showError } from "../../component/Molekul/Message/Message";
import { authService, dbService } from "../../Config/supabaseService";
import { useLoading } from "../../Redux/counter";
import { getData, storeData, useForm } from "../../util";
import { useNotification } from "../context/NotificationContext";

export default function Login() {
  const { loading, setLoading } = useLoading();
  const { expoPushToken } = useNotification();
  const router = useRouter();
  const [form, setForm, reset] = useForm({
    email: "",
    password: "",
  });

  const onContinue = async () => {
    if (!form.email || !form.password) {
      alert("Semua Form Harus di isi ");
      return;
    }
    setLoading(true);
    try {
      // Cek apakah user sudah ada di local storage
      let userData = null;
      try {
        userData = await getData("user");
        console.log("Data dari local storage:", userData);
      } catch (localError) {
        console.log("Tidak ada data di local storage:", localError);
      }

      // Jika ada data di local storage dan email cocok, login langsung
      if (userData && userData.email === form.email) {
        console.log("Login menggunakan data local storage");
        setLoading(false);
        reset();
        router.push("/(tabs)/home");
        return;
      }

      // Jika tidak ada di local storage, coba autentikasi dengan Supabase
      console.log("Login menggunakan Supabase authentication");
      const result = await authService.signIn(form.email, form.password);

      if (result.user) {
        try {
          // Coba ambil data user dari Supabase
          let supabaseUserData;
          try {
            supabaseUserData = await dbService.getUser(result.user.id);
            console.log("Data user ditemukan di Supabase:", supabaseUserData);
          } catch (supabaseError) {
            console.log(
              "User tidak ada di Supabase table, buat data baru:",
              supabaseError
            );
            // Jika user tidak ada di Supabase table, buat data baru dari metadata auth
            const newUserData = {
              uid: result.user.id,
              email: form.email,
              fullname:
                result.user.user_metadata?.fullname ||
                result.user.user_metadata?.full_name ||
                "User",
              profession: result.user.user_metadata?.profession || "",
            };

            try {
              await dbService.createUser(newUserData);
              supabaseUserData = newUserData;
              console.log(
                "User baru berhasil dibuat di Supabase:",
                supabaseUserData
              );
            } catch (createError) {
              console.log("Gagal membuat user baru:", createError);
              supabaseUserData = newUserData; // Gunakan data temporary jika gagal simpan
            }
          }

          // Update token push notification jika ada
          if (!supabaseUserData.token && expoPushToken) {
            try {
              await dbService.updateUser(supabaseUserData.uid, {
                token: expoPushToken,
              });
              supabaseUserData = { ...supabaseUserData, token: expoPushToken };
            } catch (tokenError) {
              console.log("Gagal update token:", tokenError);
            }
          }

          // Simpan data ke local storage
          await storeData("user", supabaseUserData);
          console.log("Data user berhasil disimpan:", supabaseUserData);

          setLoading(false);
          reset();
          router.push("/(tabs)/home");
        } catch (dbError) {
          console.log("Error getting user data:", dbError);
          setLoading(false);
          showError("Gagal mengambil data user");
        }
      } else {
        setLoading(false);
        showError("Login gagal, cek email dan password");
      }
    } catch (error: any) {
      setLoading(false);
      console.log("Login error:", error);
      showError(error.message || "Login gagal");
    }
  };
  return (
    <>
      <Header title="Masuk Ke Akun" type="" />
      {/* <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20} */}
      {/* > */}
      <ScrollView style={styles.container}>
        <View style={styles.page}>
          <View>
            {Logo({}, 100, 100)}
            <Text style={styles.title}>Masuk dan Mulai Konsultasi</Text>
          </View>
          <View>
            <Gap height={30} />
            <Input
              title=" Alamat Email "
              value={form.email}
              onChangeText={(value) => setForm("email", value)}
            />
            <Gap height={30} />
            <Input
              title="Password"
              value={form.password}
              onChangeText={(value) => setForm("password", value)}
              secureTextEntry
            />
            <Link fontSize={14} title="Forgot My Password" onPress={() => {}} />
            <Gap height={30} />
          </View>
          <View style={styles.button}>
            <Button title="Sign In" type="primary" onPress={onContinue} />
            <Gap height={20} />
            <View style={{ alignItems: "center" }}>
              <Link
                fontSize={20}
                title="Create New Account"
                onPress={() => {
                  setLoading(true);
                }}
              />
            </View>
            <Gap height={10} />
            <View style={{ alignItems: "center" }}>
              <Link
                fontSize={16}
                title="Login Sebagai Dokter"
                onPress={() => router.push("/(auth)/DoctorLogin")}
              />
            </View>
          </View>
        </View>
      </ScrollView>
      {loading && <Loading />}
      {/* </KeyboardAvoidingView> */}
    </>
  );
}

const styles = StyleSheet.create({
  page: {
    padding: 40,
    flex: 1,
    backgroundColor: "white",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 20,
    fontFamily: "n7",
    color: "#112340",
    marginTop: 40,
    maxWidth: 153,
  },
  button: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "white",
  },
});
