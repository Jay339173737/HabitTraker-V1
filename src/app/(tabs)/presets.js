// ============================================================================
// FILE: src/app/(tabs)/presets.js
// UI FLOW (Top to Bottom on Habit Presets Screen):
//   [1] ScreenHeader            -> "Curated Library" / "Habit Presets" / subtitle
//   [2] Horizontal Filter Bar   -> All | Health & Fitness | Productivity | Personal Development
//                                  Selected chip is purple; others are dark grey.
//   [3] Feedback Banner         -> Temporarily appears below filter bar when a preset is added
//   [4] Preset Cards List       -> Each card: category icon | preset name + tag | Add button
//                                  Add button changes to muted "Added ✓" if already in habits.
// ============================================================================

import { Ionicons } from "@expo/vector-icons";
import { useRef, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import ScreenHeader from "../../components/ScreenHeader";
import { useHabits } from "../../data/HabitContext";
import {
  categoryTheme,
  colors,
  placeholderStyles as ph,
} from "../../styles/styles";

const CATEGORIES = [
  "All",
  "Health & Fitness",
  "Productivity",
  "Personal Development",
];

const PRESETS = [
  { category: "Health & Fitness", name: "Drink water" },
  { category: "Health & Fitness", name: "Exercise" },
  { category: "Health & Fitness", name: "Walk 30 minutes" },
  { category: "Health & Fitness", name: "Sleep early" },
  { category: "Productivity", name: "Study for 1 hour" },
  { category: "Productivity", name: "Read 10 pages" },
  { category: "Productivity", name: "Plan my day" },
  { category: "Productivity", name: "Avoid distractions" },
  { category: "Personal Development", name: "Journal" },
  { category: "Personal Development", name: "Meditate" },
  { category: "Personal Development", name: "Learn something new" },
  { category: "Personal Development", name: "Practice a skill" },
];

export default function PresetsScreen() {
  const { addHabit, hasHabitName } = useHabits();

  // Local UI state: currently selected category chip
  const [filter, setFilter] = useState("All");

  // Local UI state: text shown in the feedback banner
  const [feedback, setFeedback] = useState("");

  // Ref to store timeout ID so rapid taps reset the banner timer cleanly
  const feedbackTimer = useRef(null);

  // Only render presets that match the active category chip
  const filtered =
    filter === "All" ? PRESETS : PRESETS.filter((p) => p.category === filter);

  // Tapping "Add" -> adds to habits, shows green banner for 2.4s, card switches to "Added ✓"
  const handleAdd = (preset) => {
    addHabit(preset.name);
    setFeedback(`Added "${preset.name}" to My Habits`);

    if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
    feedbackTimer.current = setTimeout(() => setFeedback(""), 2400);
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.bg }}
      contentContainerStyle={{ paddingTop: 8, paddingBottom: 48 }}
    >
      {/* [1] SCREEN HEADER */}
      <ScreenHeader
        eyebrow="Curated Library"
        title="Habit Presets"
        subtitle="Tap any preset to add it straight to your daily routine."
      />

      {/* [2] HORIZONTAL CATEGORY FILTER BAR */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={ph.filterBar}
        contentContainerStyle={ph.filterContent}
      >
        {CATEGORIES.map((cat) => {
          const active = filter === cat;
          return (
            <TouchableOpacity
              key={cat}
              // Active chip turns solid purple; inactive stays dark bordered
              style={[ph.filterChip, active && ph.filterChipActive]}
              onPress={() => setFilter(cat)}
              activeOpacity={0.8}
            >
              <Text
                style={[ph.filterChipText, active && ph.filterChipTextActive]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* [3] FEEDBACK BANNER: only rendered when feedback text is non-empty */}
      {feedback ? (
        <View style={ph.banner}>
          <Ionicons name="checkmark-circle" size={18} color={colors.doneText} />
          <Text style={ph.bannerText}>{feedback}</Text>
        </View>
      ) : null}

      {/* [4] PRESET CARDS LIST */}
      <View style={{ marginTop: 6 }}>
        {filtered.map((preset, idx) => {
          // If habit with this name already exists, UI shows disabled "Added" pill
          const added = hasHabitName(preset.name);

          // Category icon & color theme
          const theme = categoryTheme[preset.category] || categoryTheme.General;

          return (
            <View
              key={`${preset.category}-${preset.name}-${idx}`}
              style={ph.presetCard}
            >
              {/* Left: category-colored icon box */}
              <View style={[ph.presetIconBox, { backgroundColor: theme.bg }]}>
                <Ionicons name={theme.icon} size={20} color={theme.color} />
              </View>

              {/* Middle: preset name + category subtitle */}
              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={ph.habitName}>{preset.name}</Text>
                <Text style={ph.presetCategoryTag}>{preset.category}</Text>
              </View>

              {/* Right: Add button vs Added checkmark button */}
              {added ? (
                <View style={ph.disabledBtn}>
                  <Ionicons
                    name="checkmark"
                    size={14}
                    color={colors.doneText}
                  />
                  <Text style={ph.disabledBtnText}>Added</Text>
                </View>
              ) : (
                <TouchableOpacity
                  style={ph.addBtn}
                  onPress={() => handleAdd(preset)}
                  activeOpacity={0.85}
                >
                  <Ionicons name="add" size={15} color={colors.text} />
                  <Text style={ph.addBtnText}>Add</Text>
                </TouchableOpacity>
              )}
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}
