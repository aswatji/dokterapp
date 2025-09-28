import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Button, Gap, Header, Input, Link, Loading } from "../../component";
import {
  showError,
  showSuccess,
} from "../../component/Molekul/Message/Message";
import { authService, dbService } from "../../Config/supabaseService";
import { storeData, useForm } from "../../util";

import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

export default function SignUp() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm, reset] = useForm({
    fullName: "",
    email: "",
    profession: "",
    password: "",
  });
  const onContinue = async () => {
    if (!form.fullName || !form.email || !form.profession || !form.password) {
      alert("Semua Form harus diisi.");
      return;
    }
    setLoading(true);
    try {
      const data = {
        fullname: form.fullName,
        email: form.email,
        profession: form.profession,
      };
      const result = await authService.signUp(form.email, form.password, data);

      if (result.user) {
        // Simpan data user ke table Supabase
        const userData = {
          uid: result.user.id,
          fullname: form.fullName,
          email: form.email,
          profession: form.profession,
        };

        try {
          await dbService.createUser(userData);
          console.log("User berhasil disimpan ke Supabase table");
        } catch (dbError) {
          console.log("Error menyimpan ke Supabase table:", dbError);
        }

        // Simpan ke local storage
        await storeData("user", userData);
        console.log("user form : ", form);

        setLoading(false);
        reset();
        showSuccess("Selamat silahkan Masuk");
        router.push({
          pathname: "/(auth)/uploadPhoto",
          params: userData,
        });
      }
    } catch (error: any) {
      setLoading(false);
      showError(error);
    }
  };
  return (
    <>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <Header type="" title="Daftar Akun" />
        <View style={styles.container}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Input
              title="FullName"
              value={form.fullName}
              onChangeText={(value) => setForm("fullName", value)}
            />
            <Gap height={24} />
            <Input
              title="Email"
              value={form.email}
              onChangeText={(value) => setForm("email", value)}
            />
            <Gap height={24} />
            <Input
              title="Pekerjaan"
              value={form.profession}
              onChangeText={(value) => setForm("profession", value)}
            />
            <Gap height={24} />
            <Input
              title="Password"
              value={form.password}
              onChangeText={(value) => setForm("password", value)}
              secureTextEntry
            />
            <Gap height={40} />
            <Button type="primary" title="Continue" onPress={onContinue} />
            <Gap height={20} />
            <View style={{ alignItems: "center" }}>
              <Link
                fontSize={16}
                title="Daftar Sebagai Dokter"
                onPress={() => router.push("/(auth)/DoctorSignUp")}
              />
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
      {loading && <Loading />}
    </>
  );
}
const styles = StyleSheet.create({
  container: {
    padding: 40,
    paddingTop: 0,
    backgroundColor: "white",
    flex: 1,
  },
});
