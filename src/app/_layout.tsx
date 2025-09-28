import * as Notifications from "expo-notifications";
import { SplashScreen, Stack } from "expo-router";
import FlashMessage from "react-native-flash-message";
import { Provider } from "react-redux";
import { store } from "../Redux/store";
import FontProvider from "../assets/fonts/fonts";
import {NotificationProvider} from "./context/NotificationContext";

export default function RootLayout() {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldPlaySound: true,
      shouldSetBadge: true,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
  // Prevent the splash screen from auto-hiding before asset loading is complete.
  SplashScreen.preventAutoHideAsync();

  return (
    <NotificationProvider>
      <Provider store={store}>
        <FontProvider>
          <Stack initialRouteName="(auth)">
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="(chat)" options={{ headerShown: false }} />
            <Stack.Screen name="Page" options={{ headerShown: false }} />
          </Stack>
        </FontProvider>
        <FlashMessage position="top" />
      </Provider>
    </NotificationProvider>
  );
}
