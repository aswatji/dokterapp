import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { Header, List, Loading } from "../../component";
import { PesanError } from "../../component/Molekul/Message/Message";
import { dbService } from "../../Config/supabaseService";
import { useLoading } from "../../Redux/counter";
import { storeData } from "../../util";

export default function ChooseDoctor() {
  const itemCategory = useLocalSearchParams();
  const { loading, setLoading } = useLoading();
  const [dokters, setDokters] = useState<any[]>([]);

  type Dokter = {
    fullname: string;
    category: string;
    photo: string;
    [key: string]: any;
  };

  useEffect(() => {
    dokterkatagori((itemCategory as { category: string }).category);
  }, []);

  const dokterkatagori = async (category: string) => {
    setLoading(true);
    try {
      const doctors = await dbService.getDoctorsByCategory(category);
      if (doctors && doctors.length > 0) {
        const data: Dokter[] = doctors.map((doctor: any) => ({
          fullName: doctor.fullname, // Map untuk kompabilitas dengan UI existing
          fullname: doctor.fullname,
          KategoriDokter: doctor.category, // Map untuk kompabilitas
          category: doctor.category,
          photo: doctor.photo,
          uid: doctor.uid,
          ...doctor,
        }));
        setDokters(data);
        storeData("ListDokter", data);
        console.log("hasil dari get:", data);
      } else {
        PesanError("Dokter Yang Anda Pilih Tidak Ada");
      }
    } catch (error) {
      console.error("Error fetching doctors by category:", error);
      PesanError("Gagal mengambil data dokter");
    } finally {
      setLoading(false);
    }
  };
  const route = useRouter();
  return (
    <View>
      <Header
        type="dark"
        title={`pilih ${(itemCategory as { category: string }).category}`}
      />

      {dokters.map((dokter) => (
        <List
          key={dokter.uid}
          picture={{ uri: dokter.photo }}
          nama={dokter.fullName}
          desc={dokter.JenisKelamin}
          type="next"
          onPress={() => {
            console.log(
              "Navigating to ProfileDoctor with doctor data:",
              dokter
            );
            route.push({
              pathname: "/Page/dokter/ProfileDoctor",
              params: { ...dokter },
            });
          }}
        />
      ))}
      <View>{loading && <Loading />}</View>
    </View>
  );
}

const styles = StyleSheet.create({});
