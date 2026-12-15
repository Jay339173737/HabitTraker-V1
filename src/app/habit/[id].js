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
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(habit?.name || "");

  // Not Found fallback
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

  const done = isDoneOnDate(habit, getToday());
  const currentStreak = calculateStreak(habit);
  const longestStreak = calculateLongestStreak(habit);
  const totalDays = habit.completedDates.length;
  const sortedDates = [...habit.completedDates].sort((a, b) =>
    a < b ? 1 : -1,
  );

  const handleSaveEdit = () => {
    if (!editText.trim()) return;
    editHabit(habit.id, editText);
    setEditing(false);
  };

  const handleCancelEdit = () => {
    setEditText(habit.name);
    setEditing(false);
  };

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
            router.back();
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
      {/* Summary Header Card */}
      <View style={ph.detailHeroCard}>
        {editing ? (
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
          <>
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

            <View style={ph.detailSecondaryRow}>
              <TouchableOpacity
                style={ph.detailGhostBtn}
                onPress={() => {
                  setEditText(habit.name);
                  setEditing(true);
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

      {/* Statistics Card */}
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
          <View style={ph.statBox}>
            <Ionicons name="flame" size={18} color={colors.amber} />
            <Text style={ph.statValue}>{currentStreak}</Text>
            <Text style={ph.statLabel}>Current Streak</Text>
          </View>
          <View style={ph.statBox}>
            <Ionicons name="trophy" size={18} color={colors.accentLight} />
            <Text style={ph.statValue}>{longestStreak}</Text>
            <Text style={ph.statLabel}>Longest Streak</Text>
          </View>
          <View style={ph.statBox}>
            <Ionicons name="checkmark-done" size={18} color={colors.doneText} />
            <Text style={ph.statValue}>{totalDays}</Text>
            <Text style={ph.statLabel}>Days Completed</Text>
          </View>
        </View>
      </View>

      {/* Completion History Card */}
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
          <EmptyState
            icon="calendar-clear-outline"
            title="No completions yet"
            message="Tap 'Mark Done Today' to start building your streak."
          />
        ) : (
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
