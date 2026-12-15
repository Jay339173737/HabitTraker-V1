// ============================================================================
// FILE: src/app/(tabs)/_layout.js
// UI FLOW: Defines the bottom navigation bar with 4 tabs.
//   - Left to right: Habits | Presets | Notes | Settings
//   - Active tab: purple icon + purple label.
//   - Inactive tab: muted grey icon + grey label.
//   - Tapping a tab swaps the screen area above the bar.
// ============================================================================

import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { colors } from "../../styles/styles";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        // Hide default top header; each tab renders ScreenHeader inside its screen
        headerShown: false,

        // Bottom bar container appearance
        tabBarStyle: {
          backgroundColor: colors.bgElevated,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: 64,
          paddingBottom: 8,
          paddingTop: 6,
        },

        // Visual highlight for selected vs unselected tab
        tabBarActiveTintColor: colors.accentLight,
        tabBarInactiveTintColor: colors.textDim,

        // Label typography under each tab icon
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "700",
          marginTop: 2,
        },

        // Background color of the content area above the tab bar
        sceneStyle: { backgroundColor: colors.bg },
      }}
    >
      {/* TAB 1: Habits Dashboard (Home) */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Habits",
          // Filled icon when active, outline icon when inactive
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "checkmark-circle" : "checkmark-circle-outline"}
              size={size + 2}
              color={color}
            />
          ),
        }}
      />

      {/* TAB 2: Presets Library */}
      <Tabs.Screen
        name="presets"
        options={{
          title: "Presets",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "sparkles" : "sparkles-outline"}
              size={size + 2}
              color={color}
            />
          ),
        }}
      />

      {/* TAB 3: Notes Management */}
      <Tabs.Screen
        name="notes"
        options={{
          title: "Notes",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "document-text" : "document-text-outline"}
              size={size + 2}
              color={color}
            />
          ),
        }}
      />

      {/* TAB 4: Settings & Storage */}
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "settings" : "settings-outline"}
              size={size + 2}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
