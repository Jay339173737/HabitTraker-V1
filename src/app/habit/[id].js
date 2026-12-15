// ============================================================================
// FILE: src/app/habit/[id].js
// UI FLOW (Top to Bottom on Habit Details Screen):
//   UI STATE A: Habit not found -> EmptyState card with "Go Back" button
//   UI STATE B: Habit found ->
//     [1] Summary Header Card:
//           - Normal view: icon + name + created date + Mark Done button + Edit/Delete
//           - Edit view:   TextInput + Save/Cancel buttons (replaces normal view)
//     [2] Statistics Card: 3 boxes side-by-side (Current, Longest, Total Days)
//     [3] Completion History Card: date chips newest-first OR empty message
// ============================================================================

import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import EmptyState from "../../components/EmptyState";
import { useHabits } from "../../data/HabitContext";
import {
  calculateLongestStreak,
  calculateStreak,
  getToday,
  isDoneOnDate,
} from "../../data/habitHelper";
import { colors, placeholderStyles as ph } from "../../styles/styles";

export default function HabitDetailsScreen() {
  const { id } = useLocalSearchParams();
  const { getHabitById, editHabit, deleteHabit, toggleHabit } = useHabits();

  const habit = getHabitById(id);

  // Local UI state: toggles the Summary Card between view mode and edit mode
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(habit?.name || "");

  // UI STATE A: Habit missing/deleted -> fallback screen
  if (!habit) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.bg,
          justifyContent: "center",
          padding: 20,
        }}
      >
        <EmptyState
          icon="alert-circle-outline"
          title="Habit not found"
          message="This habit may have been deleted or the link is invalid."
          actionLabel="Go Back"
          onAction={() => router.back()}
        />
      </View>
    );
  }

  // Derived UI values
  const done = isDoneOnDate(habit, getToday());
  const currentStreak = calculateStreak(habit);
  const longestStreak = calculateLongestStreak(habit);
  const totalDays = habit.completedDates.length;
  const sortedDates = [...habit.completedDates].sort((a, b) =>
    a < b ? 1 : -1,
  );

  // Edit UI handlers
  const handleSaveEdit = () => {
    if (!editText.trim()) return;
    editHabit(habit.id, editText);
    setEditing(false); // switch UI back to view mode
  };

  const handleCancelEdit = () => {
    setEditText(habit.name);
    setEditing(false);
  };

  // Delete button opens native confirmation alert before wiping
  const confirmDelete = () => {
    Alert.alert(
      "Delete habit?",
      `"${habit.name}" and its full history will be removed permanently.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            deleteHabit(habit.id);
            router.back(); // return to previous screen after delete
          },
        },
      ],
    );
  };

  const createdDate = new Date(habit.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.bg }}
      contentContainerStyle={{ paddingTop: 12, paddingBottom: 48 }}
    >
      {/* [1] SUMMARY HEADER CARD: switches between Edit Mode and View Mode */}
      <View style={ph.detailHeroCard}>
        {editing ? (
          // UI STATE: Inline Edit Mode
          <>
            <Text style={ph.eyebrow}>Edit Habit Name</Text>
            <TextInput
              style={ph.noteInput}
              value={editText}
              onChangeText={setEditText}
              autoFocus
              placeholderTextColor={colors.textDim}
            />
            <View style={[ph.detailSecondaryRow, { marginTop: 12 }]}>
              <TouchableOpacity
                style={ph.detailPrimaryBtn}
                onPress={handleSaveEdit}
              >
                <Text style={{ color: colors.text, fontWeight: "800" }}>
                  Save
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={ph.detailGhostBtn}
                onPress={handleCancelEdit}
              >
                <Text style={ph.detailGhostBtnText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          // UI STATE: Normal View Mode
          <>
            {/* Top row: flame icon box + habit name + created date */}
            <View style={ph.detailHeroTop}>
              <View style={ph.detailIconBox}>
                <Ionicons
                  name="flame-outline"
                  size={24}
                  color={colors.accentLight}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={ph.detailName}>{habit.name}</Text>
                <Text style={ph.detailMeta}>Created {createdDate}</Text>
              </View>
            </View>

            {/* Full-width primary toggle: turns green when done today */}
            <TouchableOpacity
              style={[ph.detailPrimaryBtn, done && ph.detailPrimaryBtnDone]}
              onPress={() => toggleHabit(habit.id)}
              activeOpacity={0.85}
            >
              <Ionicons
                name={done ? "checkmark-circle" : "ellipse-outline"}
                size={18}
                color={colors.text}
              />
              <Text style={ph.detailPrimaryBtnText}>
                {done ? "Done Today ✓" : "Mark Done Today"}
              </Text>
            </TouchableOpacity>

            {/* Bottom row: Edit button (left) + Delete danger button (right) */}
            <View style={ph.detailSecondaryRow}>
              <TouchableOpacity
                style={ph.detailGhostBtn}
                onPress={() => {
                  setEditText(habit.name);
                  setEditing(true); // switch UI to edit mode
                }}
              >
                <Ionicons name="pencil-outline" size={15} color={colors.text} />
                <Text style={ph.detailGhostBtnText}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={ph.detailDangerBtn}
                onPress={confirmDelete}
              >
                <Ionicons
                  name="trash-outline"
                  size={15}
                  color={colors.dangerText}
                />
                <Text style={ph.detailDangerBtnText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>

      {/* [2] STATISTICS CARD: 3 equal-width boxes in a row */}
      <View style={ph.statsCard}>
        <View style={ph.cardTitleRow}>
          <Ionicons
            name="stats-chart-outline"
            size={16}
            color={colors.accentLight}
          />
          <Text style={ph.cardTitle}>Statistics</Text>
        </View>
        <View style={ph.statsGrid}>
          {/* Box 1: Current Streak */}
          <View style={ph.statBox}>
            <Ionicons name="flame" size={18} color={colors.amber} />
            <Text style={ph.statValue}>{currentStreak}</Text>
            <Text style={ph.statLabel}>Current Streak</Text>
          </View>

          {/* Box 2: Longest Streak */}
          <View style={ph.statBox}>
            <Ionicons name="trophy" size={18} color={colors.accentLight} />
            <Text style={ph.statValue}>{longestStreak}</Text>
            <Text style={ph.statLabel}>Longest Streak</Text>
          </View>

          {/* Box 3: Total Days Completed */}
          <View style={ph.statBox}>
            <Ionicons name="checkmark-done" size={18} color={colors.doneText} />
            <Text style={ph.statValue}>{totalDays}</Text>
            <Text style={ph.statLabel}>Days Completed</Text>
          </View>
        </View>
      </View>

      {/* [3] COMPLETION HISTORY CARD */}
      <View style={ph.historyCard}>
        <View style={ph.cardTitleRow}>
          <Ionicons
            name="calendar-outline"
            size={16}
            color={colors.accentLight}
          />
          <Text style={ph.cardTitle}>Completion History</Text>
        </View>

        {sortedDates.length === 0 ? (
          // UI STATE: No dates logged yet -> dashed empty card inside history
          <EmptyState
            icon="calendar-clear-outline"
            title="No completions yet"
            message="Tap 'Mark Done Today' to start building your streak."
          />
        ) : (
          // UI STATE: Render each completed date as a small green chip
          <View style={ph.historyChipRow}>
            {sortedDates.map((d) => (
              <View key={d} style={ph.historyChip}>
                <Ionicons
                  name="checkmark-circle"
                  size={13}
                  color={colors.doneText}
                />
                <Text style={ph.historyChipText}>{d}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
}
