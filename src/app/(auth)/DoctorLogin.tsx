import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Logo } from "../../assets";
import { Button, Gap, Header, Input, Link, Loading } from "../../component";
import { showError } from "../../component/Molekul/Message/Message";
import { authService, dbService } from "../../Config/supabaseService";
import { useLoading } from "../../Redux/counter";
import { getData, storeData, useForm } from "../../util";

export default function DoctorLogin() {
  const { loading, setLoading } = useLoading();
  const router = useRouter();
  const [form, setForm, reset] = useForm({
    email: "",
    password: "",
  });

  const onContinue = async () => {
    if (!form.email || !form.password) {
      alert("Email dan Password harus diisi");
      return;
    }
    setLoading(true);
    try {
      // Cek apakah dokter sudah ada di local storage
      let doctorData = null;
      try {
        doctorData = await getData("doctor");
        console.log("Data dokter dari local storage:", doctorData);
      } catch (localError) {
        console.log("Tidak ada data dokter di local storage:", localError);
      }

      // Jika ada data di local storage dan email cocok, login langsung
      if (doctorData && doctorData.email === form.email) {
        console.log("Login dokter menggunakan data local storage");
        setLoading(false);
        reset();
        router.push("/(tabs)/home"); // Sementara ke home, nanti buat dashboard dokter
        return;
      }

      // Jika tidak ada di local storage, coba autentikasi dengan Supabase
      console.log("Login dokter menggunakan Supabase authentication");
      const result = await authService.signIn(form.email, form.password);

      if (result.user) {
        try {
          // Coba ambil data dokter dari Supabase
          let supabaseDoctorData;
          try {
            supabaseDoctorData = await dbService.getDoctorByEmail(form.email);
            console.log(
              "Data dokter ditemukan di Supabase:",
              supabaseDoctorData
            );
          } catch (supabaseError) {
            console.log(
              "Dokter tidak ada di Supabase table, buat data baru:",
              supabaseError
            );
            // Jika dokter tidak ada di Supabase table, buat data baru dari metadata auth
            const newDoctorData = {
              uid: result.user.id,
              email: form.email,
              fullname:
                result.user.user_metadata?.fullname ||
                result.user.user_metadata?.full_name ||
                "Dokter",
              profession:
                result.user.user_metadata?.profession || "Dokter Umum",
              category: result.user.user_metadata?.category || "Umum",
              hospital: result.user.user_metadata?.hospital || "Rumah Sakit",
              photo: null,
              rate: 4.5,
              price: 50000,
            };

            try {
              await dbService.createDoctor(newDoctorData);
              supabaseDoctorData = newDoctorData;
              console.log(
                "Dokter baru berhasil dibuat di Supabase:",
                supabaseDoctorData
              );
            } catch (createError) {
              console.log("Gagal membuat dokter baru:", createError);
              supabaseDoctorData = newDoctorData; // Gunakan data temporary jika gagal simpan
            }
          }

          // Simpan data ke local storage
          await storeData("doctor", supabaseDoctorData);
          console.log("Data dokter berhasil disimpan:", supabaseDoctorData);

          setLoading(false);
          reset();
          router.push("/(tabs)/home"); // Sementara ke home, nanti buat dashboard dokter
        } catch (dbError) {
          console.log("Error getting doctor data:", dbError);
          setLoading(false);
          showError("Gagal mengambil data dokter");
        }
      } else {
        setLoading(false);
        showError("Login gagal, cek email dan password");
      }
    } catch (error: any) {
      setLoading(false);
      console.log("Doctor login error:", error);
      showError(error.message || "Login gagal");
    }
  };

  return (
    <>
      <Header title="Login Dokter" type="" />
      <ScrollView style={styles.container}>
        <View style={styles.page}>
          <View>
            {Logo({}, 100, 100)}
            <Text style={styles.title}>Login Sebagai Dokter</Text>
          </View>
          <View>
            <Gap height={30} />
            <Input
              title="Email Dokter"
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
            <Link fontSize={14} title="Lupa Password?" onPress={() => {}} />
            <Gap height={30} />
          </View>
          <View style={styles.button}>
            <Button title="Login Dokter" type="primary" onPress={onContinue} />
            <Gap height={20} />
            <View style={{ alignItems: "center" }}>
              <Link
                fontSize={20}
                title="Daftar Sebagai Dokter"
                onPress={() => router.push("/(auth)/DoctorSignUp")}
              />
            </View>
            <Gap height={10} />
            <View style={{ alignItems: "center" }}>
              <Link
                fontSize={16}
                title="Login Sebagai Pasien"
                onPress={() => router.push("/(auth)/Login")}
              />
            </View>
          </View>
        </View>
      </ScrollView>
      {loading && <Loading />}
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
    maxWidth: 200,
  },
  button: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "white",
  },
});
