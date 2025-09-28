import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Button, Gap, Header, Input, Loading } from "../../component";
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

export default function DoctorSignUp() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm, reset] = useForm({
    fullName: "",
    email: "",
    profession: "",
    category: "",
    hospital: "",
    password: "",
  });

  const onContinue = async () => {
    if (
      !form.fullName ||
      !form.email ||
      !form.profession ||
      !form.category ||
      !form.hospital ||
      !form.password
    ) {
      alert("Semua Form harus diisi.");
      return;
    }
    setLoading(true);
    try {
      const data = {
        fullname: form.fullName,
        email: form.email,
        profession: form.profession,
        category: form.category,
        hospital: form.hospital,
      };

      const result = await authService.signUp(form.email, form.password, data);

      if (result.user) {
        // Simpan data dokter ke table doctors
        const doctorData = {
          uid: result.user.id,
          fullname: form.fullName,
          email: form.email,
          profession: form.profession,
          category: form.category,
          hospital: form.hospital,
          photo: null,
          rate: 4.5, // Default rating
          price: 50000, // Default price
        };

        try {
          await dbService.createDoctor(doctorData);
          console.log("Doctor berhasil disimpan ke Supabase table");
        } catch (dbError) {
          console.log("Error menyimpan ke Supabase table:", dbError);
        }

        // Simpan ke local storage
        await storeData("doctor", doctorData);
        console.log("doctor form : ", form);

        setLoading(false);
        reset();
        showSuccess("Selamat! Registrasi dokter berhasil");
        router.push("/(auth)/Login");
      }
    } catch (error: any) {
      setLoading(false);
      showError(error.message || "Registrasi gagal");
    }
  };

  return (
    <>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <Header type="" title="Daftar Sebagai Dokter" />
        <View style={styles.container}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Input
              title="Nama Lengkap"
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
              title="Spesialisasi"
              value={form.profession}
              onChangeText={(value) => setForm("profession", value)}
            />
            <Gap height={24} />
            <Input
              title="Kategori"
              value={form.category}
              onChangeText={(value) => setForm("category", value)}
            />
            <Gap height={24} />
            <Input
              title="Rumah Sakit"
              value={form.hospital}
              onChangeText={(value) => setForm("hospital", value)}
            />
            <Gap height={24} />
            <Input
              title="Password"
              value={form.password}
              onChangeText={(value) => setForm("password", value)}
              secureTextEntry
            />
            <Gap height={40} />
            <Button
              type="primary"
              title="Daftar Sebagai Dokter"
              onPress={onContinue}
            />
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
      {loading && <Loading />}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    flex: 1,
    paddingHorizontal: 40,
    paddingVertical: 20,
  },
});
