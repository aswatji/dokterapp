import * as Notifications from "expo-notifications";
// import { Subscription } from "expo-notifications";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { registerForPushNotificationsAsync } from "../../util/pushNotification/usePushNotification";

interface NotificationContextType {
  expoPushToken: string | null;
  notification: Notifications.Notification | null;
  error: Error | null;
}

const NotificationContext = createContext<NotificationContextType | undefined>(
  undefined
);

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error(
      "useNotification must be used within a NotificationProvider"
    );
  }
  return context;
};

interface NotificationProviderProps {
  children: ReactNode;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({
  children,
}) => {
  const [expoPushToken, setExpoPushToken] = useState<string | null>(null);
  const [notification, setNotification] =
    useState<Notifications.Notification | null>(null);
  const [error, setError] = useState<Error | null>(null);

  const notificationListener = useRef<Notifications.Subscription>(null);
  const responseListener = useRef<Notifications.Subscription | null>(null);

  useEffect(() => {
    registerForPushNotificationsAsync().then(
      (token) => setExpoPushToken(token),
      (error) => setError(error)
    );

    notificationListener.current =
      Notifications.addNotificationReceivedListener((notification) => {
        console.log("🔔 Notification Received: ", notification);
        setNotification(notification);
      });

    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        console.log(
          "🔔 Notification Response: ",
          JSON.stringify(response, null, 2),
          JSON.stringify(response.notification.request.content.data, null, 2)
        );
        // Handle the notification response here
      });

    return () => {
      if (notificationListener.current) {
        Notifications.removeNotificationSubscription(
          notificationListener.current
        );
      }
      if (responseListener.current) {
        Notifications.removeNotificationSubscription(responseListener.current);
      }
    };
  }, []);

  return (
    <NotificationContext.Provider
      value={{ expoPushToken, notification, error }}
    >
      {children}
    </NotificationContext.Provider>
  );
};
export default NotificationProvider;

// PushNotificationContext.tsx
// import Constants from "expo-constants";
// import * as Device from "expo-device";
// import * as Notifications from "expo-notifications";
// import React, { createContext, ReactNode, useEffect, useState } from "react";
// import { Platform } from "react-native";

// type PushNotificationContextType = {
//   expoPushToken: string;
//   notification: Notifications.Notification | undefined;
//   registerForPushNotifications: () => Promise<void>;
//   sendPushNotification: (expoPushToken: string) => void;
// };

// const PushNotificationContext = createContext<
//   PushNotificationContextType | undefined
// >(undefined);

// const NotificationProvider: React.FC<{ children: ReactNode }> = ({
//   children,
// }) => {
//   const [expoPushToken, setExpoPushToken] = useState("");
//   const [notification, setNotification] = useState<
//     Notifications.Notification | undefined
//   >(undefined);

//   // Handle notification reception
//   useEffect(() => {
//     const notificationListener = Notifications.addNotificationReceivedListener(
//       (notification) => {
//         setNotification(notification);
//       }
//     );

//     const responseListener =
//       Notifications.addNotificationResponseReceivedListener((response) => {
//         console.log("Notification response received:", response);
//       });

//     return () => {
//       notificationListener.remove();
//       responseListener.remove();
//     };
//   }, []);

//   // Function to register for push notifications
//   const registerForPushNotifications = async () => {
//     if (Platform.OS === "android") {
//       await Notifications.setNotificationChannelAsync("default", {
//         name: "default",
//         importance: Notifications.AndroidImportance.MAX,
//         vibrationPattern: [0, 250, 250, 250],
//         lightColor: "#FF231F7C",
//       });
//     }

//     if (Device.isDevice) {
//       const { status: existingStatus } =
//         await Notifications.getPermissionsAsync();
//       let finalStatus = existingStatus;
//       if (existingStatus !== "granted") {
//         const { status } = await Notifications.requestPermissionsAsync();
//         finalStatus = status;
//       }

//       if (finalStatus !== "granted") {
//         console.error(
//           "Permission not granted to get push token for push notifications!"
//         );
//         return;
//       }

//       const projectId =
//         Constants?.expoConfig?.extra?.eas?.projectId ??
//         Constants?.easConfig?.projectId;
//       if (!projectId) {
//         console.error("Project ID not found");
//         return;
//       }

//       try {
//         const pushTokenResponse = await Notifications.getExpoPushTokenAsync({
//           projectId,
//         });
//         const pushTokenString = pushTokenResponse.data;
//         if (pushTokenString) {
//           setExpoPushToken(pushTokenString);
//         }
//       } catch (e) {
//         console.error("Error retrieving push token:", e);
//       }
//     } else {
//       console.error("Must use physical device for push notifications");
//     }
//   };

//   // Function to send a push notification
//   const sendPushNotification = (expoPushToken: string) => {
//     const message = {
//       to: expoPushToken,
//       sound: "default",
//       title: "Original Title",
//       body: "And here is the body!",
//       data: { someData: "goes here" },
//     };

//     fetch("https://exp.host/--/api/v2/push/send", {
//       method: "POST",
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(message),
//     });
//   };

//   return (
//     <PushNotificationContext.Provider
//       value={{
//         expoPushToken,
//         notification,
//         registerForPushNotifications,
//         sendPushNotification,
//       }}
//     >
//       {children}
//     </PushNotificationContext.Provider>
//   );
// };

// // Custom hook to use push notification context
// const useNotification = (): PushNotificationContextType => {
//   const context = React.useContext(PushNotificationContext);
//   if (!context) {
//     throw new Error(
//       "usePushNotification must be used within a NotificationProvider"
//     );
//   }
//   return context;
// };

// export { NotificationProvider, useNotification };
