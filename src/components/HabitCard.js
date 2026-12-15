// ============================================================================
// FILE: src/components/HabitCard.js
// PURPOSE: One habit row with checkbox, name, streak pill, days logged, details.
// ============================================================================

import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { colors, placeholderStyles as ph } from "../styles/styles";

function HabitCard({ habit, done, streak, onToggle, onOpenDetails }) {
  const dates = Array.isArray(habit?.completedDates)
    ? habit.completedDates
    : [];

  return (
    <View style={[ph.habitCard, done && ph.habitCardDone]}>
      <TouchableOpacity
        style={[ph.habitCheck, done && ph.habitCheckDone]}
        onPress={onToggle}
        activeOpacity={0.8}
      >
        {done ? <Text style={ph.habitCheckMark}>✓</Text> : null}
      </TouchableOpacity>

      <View style={ph.habitInfo}>
        <View style={ph.habitNameRow}>
          <Text style={[ph.habitName, done && ph.habitNameDone]}>
            {habit?.name || "Untitled"}
          </Text>

          {streak > 0 ? (
            <View style={ph.streakPill}>
              <Ionicons name="flame" size={11} color={colors.streakText} />
              <Text style={ph.streakPillText}>{streak}d</Text>
            </View>
          ) : null}
        </View>

        <Text style={ph.habitMeta}>
          {dates.length} day{dates.length === 1 ? "" : "s"} logged
        </Text>
      </View>

      <TouchableOpacity
        style={ph.habitDetailsBtn}
        onPress={onOpenDetails}
        activeOpacity={0.7}
      >
        <Ionicons name="chevron-forward" size={18} color={colors.accentLight} />
      </TouchableOpacity>
    </View>
  );
}

export default HabitCard;
