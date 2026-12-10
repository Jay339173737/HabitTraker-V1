// [PLACEHOLDER UI - Habit Details Screen]
// Uses Expo Router dynamic route parameter `id` from /habit/[id].
// Lets the user view streak stats, edit the habit name, or delete the habit.

import { useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useHabits } from "../../data/HabitContext";
import {
  calculateLongestStreak,
  calculateStreak,
  isDoneOnDate,
} from "../../data/habitHelper";
import { placeholderStyles, styles } from "../../styles/styles";

export default function HabitDetailScreen() {
  // Read the `id` parameter passed from the Home screen
  const params = useLocalSearchParams();
  const habitId = Array.isArray(params.id) ? params.id[0] : params.id;

  const { today, getHabitById, toggleHabit, editHabit, deleteHabit } =
    useHabits();

  const habit = getHabitById(habitId);

  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(habit ? habit.name : "");

  // Update the text box if the user opens a different habit
  useEffect(() => {
    if (habit) {
      setNewName(habit.name);
    }
  }, [habit]);

  // If the habit does not exist (for example, it was deleted), show a simple message
  if (!habit) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Habit Not Found</Text>
        <Text style={placeholderStyles.helperText}>
          This habit could not be found.
        </Text>
        <TouchableOpacity style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const doneToday = isDoneOnDate(habit, today);
  const currentStreak = calculateStreak(habit.completedDates, today);
  const longestStreak = calculateLongestStreak(habit.completedDates);

  function handleSaveName() {
    if (newName.trim() === "") {
      return;
    }
    editHabit(habit.id, newName);
    setIsEditing(false);
  }

  function handleDelete() {
    Alert.alert("Delete Habit", "Do you want to delete this habit?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          deleteHabit(habit.id);
          router.back();
        },
      },
    ]);
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#111", padding: 16 }}>
      <View style={[styles.card, doneToday && styles.cardDone]}>
        <Text style={placeholderStyles.helperText}>
          [Habit Details Placeholder]
        </Text>

        {isEditing ? (
          <>
            <TextInput
              style={styles.input}
              value={newName}
              onChangeText={setNewName}
              placeholder="Habit name"
              placeholderTextColor="gray"
            />
            <View style={placeholderStyles.actionRow}>
              <TouchableOpacity style={styles.button} onPress={handleSaveName}>
                <Text style={styles.buttonText}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={placeholderStyles.smallButton}
                onPress={() => {
                  setNewName(habit.name);
                  setIsEditing(false);
                }}
              >
                <Text style={placeholderStyles.smallButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <>
            <Text style={styles.title}>{habit.name}</Text>
            <Text style={placeholderStyles.helperText}>
              Created on: {habit.createdAt}
            </Text>

            <View style={placeholderStyles.actionRow}>
              <TouchableOpacity
                style={styles.button}
                onPress={() => toggleHabit(habit.id)}
              >
                <Text style={styles.buttonText}>
                  {doneToday ? "✅ Done Today" : "⬜ Mark Done"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={placeholderStyles.smallButton}
                onPress={() => setIsEditing(true)}
              >
                <Text style={placeholderStyles.smallButtonText}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={placeholderStyles.deleteButton}
                onPress={handleDelete}
              >
                <Text style={placeholderStyles.smallButtonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>

      {/* [PLACEHOLDER UI - Streak Statistics] */}
      <Text style={styles.title}>Statistics</Text>
      <View style={styles.card}>
        <Text style={styles.text}>🔥 Current Streak: {currentStreak} days</Text>
        <Text style={styles.text}>🏆 Longest Streak: {longestStreak} days</Text>
        <Text style={styles.text}>
          📅 Total Days Completed: {habit.completedDates.length}
        </Text>
      </View>

      {/* [PLACEHOLDER UI - Completion History List] */}
      <Text style={styles.title}>Completion History</Text>
      <View style={styles.card}>
        {habit.completedDates.length === 0 ? (
          <Text style={placeholderStyles.helperText}>
            No completed dates yet.
          </Text>
        ) : (
          [...habit.completedDates].reverse().map((date) => (
            <Text key={date} style={styles.text}>
              ✅ {date}
            </Text>
          ))
        )}
      </View>
    </ScrollView>
  );
}
