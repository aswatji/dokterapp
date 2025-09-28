import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import {
  Button,
  Header,
  Menu,
  PaymentModal,
  ProfileItem,
} from "../../../component";
import { PaymentData } from "../../../Config/midtransService";
import { dbService } from "../../../Config/supabaseService";
import { colors, getData } from "../../../util";

export default function ProfileDoctor() {
  const params = useLocalSearchParams();
  const route = useRouter();

  type DoctorParams = {
    fullName?: string;
    Universitas?: string;
    KategoriDokter?: string;
    AlamatRumahSakit?: string;
    No_Str?: string;
    photo?: string;
    uid?: string;
    price?: string;
  };

  const {
    fullName,
    Universitas,
    KategoriDokter,
    AlamatRumahSakit,
    No_Str,
    photo,
    uid,
    price,
  } = params as DoctorParams;

  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [hasPaymentAccess, setHasPaymentAccess] = useState(false);
  const [checkingAccess, setCheckingAccess] = useState(true);

  useEffect(() => {
    loadUserData();
  }, []);

  useEffect(() => {
    if (user?.uid && uid) {
      checkPaymentAccess();
    }
  }, [user, uid]);

  const loadUserData = async () => {
    try {
      const userData = await getData("user");
      setUser(userData);
    } catch (error) {
      console.error("Error loading user data:", error);
    }
  };

  const checkPaymentAccess = async () => {
    try {
      setCheckingAccess(true);
      // Use the user data from local storage instead of requiring Supabase auth
      if (user?.uid && uid) {
        const payment = await dbService.checkPaymentAccess(user.uid, uid);
        setHasPaymentAccess(!!payment);
      }
    } catch (error) {
      console.error("Error checking payment access:", error);
      setHasPaymentAccess(false);
    } finally {
      setCheckingAccess(false);
    }
  };

  const handleStartConsultation = async () => {
    if (hasPaymentAccess) {
      // User already paid, go directly to chat
      navigateToChat();
    } else {
      // Show payment modal
      if (!user?.uid || !uid || !price) {
        Alert.alert("Error", "Data tidak lengkap untuk memulai pembayaran");
        return;
      }
      setShowPaymentModal(true);
    }
  };

  const handlePaymentSuccess = async (orderId: string) => {
    try {
      setShowPaymentModal(false);
      setHasPaymentAccess(true);

      Alert.alert(
        "Pembayaran Berhasil!",
        "Pembayaran telah berhasil. Anda sekarang dapat memulai konsultasi.",
        [
          {
            text: "Mulai Konsultasi",
            onPress: navigateToChat,
          },
        ]
      );
    } catch (error) {
      console.error("Error handling payment success:", error);
      Alert.alert("Error", "Terjadi kesalahan setelah pembayaran berhasil");
    }
  };

  const navigateToChat = () => {
    console.log("Navigating to chat with params:", params);
    console.log("User data:", user);
    console.log("Doctor UID:", uid);
    console.log("Has payment access:", hasPaymentAccess);

    route.push({
      pathname: "/(chat)/Chatting",
      params: {
        ...params,
      },
    });
  };

  const getPaymentData = (): PaymentData => {
    return {
      doctorId: uid || "",
      doctorName: fullName || "Dokter",
      price: parseInt(price || "0"),
      userId: user?.uid || "",
      userName: user?.fullName || user?.name || "User",
      userEmail: user?.email || "",
    };
  };

  const getButtonText = () => {
    if (checkingAccess) return "Checking...";
    if (hasPaymentAccess) return "Start Consultation";
    return `Pay & Start Consultation (Rp ${parseInt(
      price || "0"
    ).toLocaleString("id-ID")})`;
  };

  const getButtonColor = () => {
    if (hasPaymentAccess) return colors.primary;
    return colors.terti; // Blue for payment button
  };

  return (
    <View style={styles.container}>
      <Header title="Doctor Profile" />
      <Menu
        name={fullName}
        desc={KategoriDokter}
        picture={photo ? { uri: String(photo) } : undefined}
      />
      <View style={styles.content}>
        <ProfileItem nama="Alumnus" desc={Universitas} />
        <ProfileItem nama="Tempat Praktik" desc={AlamatRumahSakit} />
        <ProfileItem nama="NO STR" desc={No_Str} />
        <ProfileItem
          nama="Biaya Konsultasi"
          desc={
            price ? `Rp ${parseInt(price).toLocaleString("id-ID")}` : "Gratis"
          }
        />

        <Button
          title={getButtonText()}
          onPress={handleStartConsultation}
          disable={checkingAccess || loading}
        />
      </View>

      {/* Payment Modal */}
      <PaymentModal
        visible={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onSuccess={handlePaymentSuccess}
        paymentData={getPaymentData()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  content: { padding: 16 },
});
