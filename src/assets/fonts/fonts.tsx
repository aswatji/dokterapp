import {
  Nunito_200ExtraLight,
  Nunito_300Light,
  Nunito_400Regular,
  Nunito_500Medium,
  Nunito_600SemiBold,
  Nunito_700Bold,
  Nunito_800ExtraBold,
  Nunito_900Black,
  useFonts,
} from "@expo-google-fonts/nunito";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export default function FontProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loaded, error] = useFonts({
    n2: Nunito_200ExtraLight,
    n3: Nunito_300Light,
    n4: Nunito_400Regular,
    n5: Nunito_500Medium,
    n6: Nunito_600SemiBold,
    n7: Nunito_700Bold,
    n8: Nunito_800ExtraBold,
    n9: Nunito_900Black,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return <>{children}</>;
}
