// ============================================================================
// FILE: src/components/HabitCard.js
// UI FLOW (Left to Right on one Habit Row):
//   [Left]   Circular checkmark button -> tap toggles done visual (green card)
//   [Middle] Habit name + optional flame streak pill + "X days logged" subtext
//   [Right]  Chevron button -> tap navigates to Habit Details screen
// ============================================================================

import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { colors, placeholderStyles as ph } from "../styles/styles";

function HabitCard({ habit, done, streak, onToggle, onOpenDetails }) {
  return (
    // Entire card switches to green dark style when done === true
    <View style={[ph.habitCard, done && ph.habitCardDone]}>
      {/* Left: Checkbox circle */}
      <TouchableOpacity
        style={[ph.habitCheck, done && ph.habitCheckDone]}
        onPress={onToggle}
        activeOpacity={0.8}
      >
        {done ? <Text style={ph.habitCheckMark}>✓</Text> : null}
      </TouchableOpacity>

      {/* Middle: Title + streak + logged count */}
      <View style={ph.habitInfo}>
        <View style={ph.habitNameRow}>
          <Text style={[ph.habitName, done && ph.habitNameDone]}>
            {habit.name}
          </Text>

          {/* Amber flame pill only shown if streak > 0 */}
          {streak > 0 ? (
            <View style={ph.streakPill}>
              <Ionicons name="flame" size={11} color={colors.streakText} />
              <Text style={ph.streakPillText}>{streak}d</Text>
            </View>
          ) : null}
        </View>
        <Text style={ph.habitMeta}>
          {habit.completedDates.length} day
          {habit.completedDates.length === 1 ? "" : "s"} logged
        </Text>
      </View>

      {/* Right: Details chevron button */}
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
