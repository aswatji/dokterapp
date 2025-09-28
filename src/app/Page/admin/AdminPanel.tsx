import React, { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { Button, Gap, Header } from "../../../component";
import {
  addEmailToExistingDoctors,
  createSampleDoctors,
} from "../../../util/doctorEmailUpdate";

export default function AdminPanel() {
  const [loading, setLoading] = useState(false);

  const handleUpdateEmails = async () => {
    if (loading) return;

    Alert.alert(
      "Update Doctor Emails",
      "Apakah Anda yakin ingin menambahkan email ke semua dokter yang belum punya email?",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Ya, Update",
          onPress: async () => {
            setLoading(true);
            try {
              await addEmailToExistingDoctors();
              Alert.alert("Sukses", "Email dokter berhasil diupdate");
            } catch (error) {
              Alert.alert("Error", "Gagal update email dokter");
              console.error(error);
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  const handleCreateSampleDoctors = async () => {
    if (loading) return;

    Alert.alert(
      "Create Sample Doctors",
      "Apakah Anda yakin ingin membuat data dokter contoh?",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Ya, Buat",
          onPress: async () => {
            setLoading(true);
            try {
              await createSampleDoctors();
              Alert.alert("Sukses", "Data dokter contoh berhasil dibuat");
            } catch (error) {
              Alert.alert("Error", "Gagal membuat data dokter contoh");
              console.error(error);
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Header title="Admin Panel" />
      <View style={styles.content}>
        <Text style={styles.title}>Doctor Management</Text>
        <Gap height={20} />

        <Button
          title={loading ? "Processing..." : "Update Doctor Emails"}
          onPress={handleUpdateEmails}
          disable={loading}
        />
        <Gap height={20} />

        <Button
          title={loading ? "Processing..." : "Create Sample Doctors"}
          onPress={handleCreateSampleDoctors}
          disable={loading}
        />
        <Gap height={30} />

        <Text style={styles.description}>
          • Update Doctor Emails: Menambahkan email ke dokter yang belum punya
          email{"\n"}• Create Sample Doctors: Membuat data dokter contoh untuk
          testing
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
});
