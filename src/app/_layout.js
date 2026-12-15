import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { HabitProvider } from "../data/HabitContext";
import { colors } from "../styles/styles";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <HabitProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: colors.bg },
            headerTintColor: colors.text,
            headerTitleStyle: { fontWeight: "700", fontSize: 17 },
            headerShadowVisible: false,
            headerBackTitle: "Back",
            contentStyle: { backgroundColor: colors.bg },
          }}
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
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
