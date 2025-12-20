import { Tabs } from "expo-router";
import React from "react";

import { Colors } from "~/constants/colors";
import { useColorScheme } from "~/hooks/useColorScheme";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].primary[700],
        headerShown: false,
        tabBarStyle: {
          position: "absolute",
          bottom: 32,
          marginHorizontal: 100,
          borderRadius: 100,
          backgroundColor: Colors[colorScheme ?? "light"].background,
          display: "none",
          alignItems: "center",
          justifyContent: "center",
          height: 60,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.1,
          shadowRadius: 10,
          elevation: 8,
        },
      }}
    >
      <Tabs.Screen name="index" />
    </Tabs>
  );
}
