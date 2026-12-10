// [PLACEHOLDER UI - Settings Screen]
// Shows current saved data status and lets you test AsyncStorage reload/reset.

import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useHabits } from "../../data/HabitContext";
import { placeholderStyles, styles } from "../../styles/styles";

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

  function handleReset() {
    Alert.alert(
      "Reset All Data",
      "This will delete all saved habits and notes. Continue?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: () => {
            resetAllData();
          },
        },
      ]
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={placeholderStyles.helperText}>
        [Settings Design Area Placeholder]
      </Text>
      <Text style={styles.title}>Settings & Storage</Text>

      <View style={styles.card}>
        <Text style={styles.text}>
          Data Loaded: {isLoaded ? "Yes" : "Loading..."}
        </Text>
        <Text style={styles.text}>Current Date: {today}</Text>
        <Text style={styles.text}>Total Habits: {habits.length}</Text>
        <Text style={styles.text}>Total Notes: {notes.length}</Text>
        <Text style={styles.text}>
          Today&apos;s Progress: {dailyProgress.completed} /{" "}
          {dailyProgress.total} ({dailyProgress.percentage}%)
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={placeholderStyles.helperText}>
          AsyncStorage Test Buttons
        </Text>
        <View style={placeholderStyles.actionRow}>
          <TouchableOpacity style={styles.button} onPress={reloadData}>
            <Text style={styles.buttonText}>Reload Storage</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={placeholderStyles.deleteButton}
            onPress={handleReset}
          >
            <Text style={placeholderStyles.smallButtonText}>
              Reset All Data
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
