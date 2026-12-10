// Root Expo Router layout.
// Wraps the whole app in <HabitProvider> so every screen shares the same data.

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { HabitProvider } from "../data/HabitContext";

export default function RootLayout() {
  return (
    <HabitProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#111" },
          headerTintColor: "white",
          contentStyle: { backgroundColor: "#111" },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="habit/[id]" options={{ title: "Habit Details" }} />
      </Stack>
    </HabitProvider>
  );
}
