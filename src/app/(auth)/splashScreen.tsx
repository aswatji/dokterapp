import React, { useEffect } from "react";
import { Image, StyleSheet, Text, View } from "react-native";

import { useRouter } from "expo-router";
import { supabase } from "../../Config/supabaseConfig";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      setTimeout(() => {
        if (session) {
          router.replace("/(tabs)/home");
        } else {
          router.replace("/(auth)/getStarted");
        }
      }, 1000); // SplashScreen tampil 1 detik
    };

    checkUser();

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && session) {
        router.replace("/(tabs)/home");
      } else if (event === "SIGNED_OUT") {
        router.replace("/(auth)/getStarted");
      }
    });

    return () => subscription.unsubscribe();
  }, [router]);

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/icon/adaptive-icon.png")}
        style={{ width: 200, height: 200 }}
      />
      <Text style={styles.text}>Dokter Ku</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 100,
    height: 100,
    color: "red",
  },
  text: {
    fontSize: 24,
    marginTop: 10,
    fontFamily: "n9",
  },
});
