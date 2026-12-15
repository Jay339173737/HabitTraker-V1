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
      highlight: true,
    },
  ];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.bg }}
      contentContainerStyle={{ paddingTop: 8, paddingBottom: 48 }}
    >
      <ScreenHeader
        eyebrow="App Preferences"
        title="Settings & Storage"
        subtitle="Persistence status and local data controls."
      />

      {/* Storage Status Card */}
      <View style={ph.settingsCard}>
        <View style={ph.cardTitleRow}>
          <Ionicons
            name="hardware-chip-outline"
            size={16}
            color={colors.accentLight}
          />
          <Text style={ph.cardTitle}>Storage Status</Text>
        </View>

        {rows.map((row, i) => (
          <View
            key={row.label}
            style={[ph.statusRow, i === rows.length - 1 && ph.statusRowLast]}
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

      {/* Data Controls Card */}
      <View style={ph.settingsCard}>
        <View style={ph.cardTitleRow}>
          <Ionicons
            name="options-outline"
            size={16}
            color={colors.accentLight}
          />
          <Text style={ph.cardTitle}>Data Controls</Text>
        </View>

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
