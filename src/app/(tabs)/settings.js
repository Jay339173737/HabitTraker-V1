// ============================================================================
// FILE: src/app/(tabs)/settings.js
// UI FLOW (Top to Bottom on Settings & Storage Screen):
//   [1] ScreenHeader          -> "App Preferences" / "Settings & Storage" / subtitle
//   [2] Storage Status Card   -> 5 read-only rows: Data Loaded, Date, Habits, Notes, Progress
//   [3] Data Controls Card    -> Purple "Reload Storage" button + Red "Reset All Data" button
// ============================================================================

import { Ionicons } from "@expo/vector-icons";
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";
import ScreenHeader from "../../components/ScreenHeader";
import { useHabits } from "../../data/HabitContext";
import { colors, placeholderStyles as ph } from "../../styles/styles";

export default function SettingsScreen() {
  const {
    habits,
    notes,
    today,
    isLoaded,
    dailyProgress,
    reloadData,
    resetAllData,
  } = useHabits();

  // Tapping red "Reset All Data" opens native confirmation alert first
  const confirmReset = () => {
    Alert.alert(
      "Reset all data?",
      "All habits and notes will be permanently deleted. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: () => resetAllData(),
        },
      ],
    );
  };

  // Rows displayed in the Storage Status card
  const rows = [
    {
      icon: "server-outline",
      label: "Data Loaded",
      value: isLoaded ? "Yes" : "No",
    },
    {
      icon: "calendar-outline",
      label: "Current Date",
      value: today,
    },
    {
      icon: "checkmark-circle-outline",
      label: "Total Habits",
      value: String(habits.length),
    },
    {
      icon: "document-text-outline",
      label: "Total Notes",
      value: String(notes.length),
    },
    {
      icon: "pie-chart-outline",
      label: "Today's Progress",
      value: `${dailyProgress.completed}/${dailyProgress.total} (${dailyProgress.percentage}%)`,
      highlight: true, // purple value text
    },
  ];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.bg }}
      contentContainerStyle={{ paddingTop: 8, paddingBottom: 48 }}
    >
      {/* [1] SCREEN HEADER */}
      <ScreenHeader
        eyebrow="App Preferences"
        title="Settings & Storage"
        subtitle="Persistence status and local data controls."
      />

      {/* [2] STORAGE STATUS CARD */}
      <View style={ph.settingsCard}>
        <View style={ph.cardTitleRow}>
          <Ionicons
            name="hardware-chip-outline"
            size={16}
            color={colors.accentLight}
          />
          <Text style={ph.cardTitle}>Storage Status</Text>
        </View>

        {/* Each row: left icon + label, right value */}
        {rows.map((row, i) => (
          <View
            key={row.label}
            style={[
              ph.statusRow,
              i === rows.length - 1 && ph.statusRowLast, // remove bottom divider on last row
            ]}
          >
            <View style={ph.statusLabelRow}>
              <Ionicons name={row.icon} size={15} color={colors.textMuted} />
              <Text style={ph.statusLabel}>{row.label}</Text>
            </View>
            <Text style={row.highlight ? ph.statusValueAccent : ph.statusValue}>
              {row.value}
            </Text>
          </View>
        ))}
      </View>

      {/* [3] DATA CONTROLS CARD */}
      <View style={ph.settingsCard}>
        <View style={ph.cardTitleRow}>
          <Ionicons
            name="options-outline"
            size={16}
            color={colors.accentLight}
          />
          <Text style={ph.cardTitle}>Data Controls</Text>
        </View>

        {/* Soft purple button: re-reads storage without deleting */}
        <TouchableOpacity
          style={ph.controlBtn}
          onPress={reloadData}
          activeOpacity={0.85}
        >
          <Ionicons
            name="refresh-outline"
            size={17}
            color={colors.accentLight}
          />
          <Text style={ph.controlBtnText}>Reload Storage</Text>
        </TouchableOpacity>

        {/* Red danger button: destructive wipe with confirmation */}
        <TouchableOpacity
          style={ph.destructiveBtn}
          onPress={confirmReset}
          activeOpacity={0.85}
        >
          <Ionicons name="trash-outline" size={17} color={colors.dangerText} />
          <Text style={ph.destructiveBtnText}>Reset All Data</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
