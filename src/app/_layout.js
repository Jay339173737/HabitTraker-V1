// ============================================================================
// FILE: src/app/_layout.js
// UI FLOW: Root shell of the entire app.
//   1. SafeAreaProvider wraps everything so UI avoids notches/status bars.
//   2. HabitProvider wraps the navigator so all screens share data.
//   3. Stack Navigator defines the top-level screen transitions:
//        - "(tabs)" renders with no stack header (tabs draw their own UI).
//        - "habit/[id]" pushes on top with a back button in the header.
// ============================================================================

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { HabitProvider } from "../data/HabitContext";
import { colors } from "../styles/styles";

export default function RootLayout() {
  return (
    // Ensures all UI screens respect device safe areas (status bar/notch).
    <SafeAreaProvider>
      {/* Makes habits/notes state available to every screen's UI */}
      <HabitProvider>
        {/* Light status bar text on top of dark #0B0B12 background */}
        <StatusBar style="light" />

        {/* Stack handles forward push (/habit/[id]) and back navigation */}
        <Stack
          screenOptions={{
            // Dark header bar matching the app theme
            headerStyle: { backgroundColor: colors.bg },
            // White title + back arrow text
            headerTintColor: colors.text,
            headerTitleStyle: { fontWeight: "700", fontSize: 17 },
            // No drop shadow under the header for a flat dark UI
            headerShadowVisible: false,
            // Custom label on the header back button
            headerBackTitle: "Back",
            // Screen background behind all pushed screens
            contentStyle: { backgroundColor: colors.bg },
          }}
        >
          {/* Bottom Tab screens: hide stack header because tabs have their own headers */}
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

          {/* Pushed Detail screen: shows header with "Habit Details" + Back button */}
          <Stack.Screen
            name="habit/[id]"
            options={{
              title: "Habit Details",
              headerBackTitle: "Back",
            }}
          />
        </Stack>
      </HabitProvider>
    </SafeAreaProvider>
  );
}
