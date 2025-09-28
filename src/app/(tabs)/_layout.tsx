import { FontAwesome5, FontAwesome6 } from "@expo/vector-icons";
import { colors } from "../../util";

import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs
      initialRouteName="home"
      screenOptions={{
        // tabBarActiveTintColor: colors.primary,
        tabBarStyle: {
          backgroundColor: colors.secondary,
          borderColor: colors.secondary,
          paddingHorizontal: 12,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Doctor",
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <FontAwesome6 size={28} name="user-doctor" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="message"
        options={{
          headerShown: false,
          title: "Message",
          tabBarIcon: ({ color }) => (
            <FontAwesome6 size={28} name="message" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="hospital"
        options={{
          headerShown: false,
          title: "hospital",
          tabBarIcon: ({ color }) => (
            <FontAwesome5 size={28} name="hospital" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
