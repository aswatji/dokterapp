import { ImageBackground } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Logo from "../../assets/Ilustration/logo";
import { Button, Gap } from "../../component";

export default function GetStarted() {
  const router = useRouter();
  return (
    <ImageBackground
      source={require("../../assets/Ilustration/get_started.jpg")}
      style={styles.container}
    >
      <View style={styles.subContainer}>
        {Logo({}, 100, 100)}
        <View>
          <Text style={styles.text}>
            Konsultasi dengan dokter jadi lebih mudah & fleksibel
          </Text>
        </View>
        <View>
          <Button
            title="Get Started"
            onPress={() => {
              router.push("/(auth)/SignUp");
            }}
          />
          <Gap height={20} />
          <Button
            title="Sign In"
            type="secondary"
            onPress={() => {
              router.push("/(auth)/Login");
            }}
          />
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 40,
  },
  subContainer: {
    flex: 1,
    justifyContent: "space-between",
  },
  text: {
    fontSize: 28,
    fontFamily: "n9",
  },
});
