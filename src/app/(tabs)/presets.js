// [PLACEHOLDER UI - Habit Preset Library Screen]
// Lets users browse predefined habit categories and add presets
// directly into their personal habit list using the existing addHabit() function.

import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useHabits } from "../../data/HabitContext";
import { HABIT_PRESET_CATEGORIES } from "../../data/habitPresets";
import { placeholderStyles, styles } from "../../styles/styles";

export default function PresetsScreen() {
  const { addHabit, hasHabitName } = useHabits();

  // Tracks which category is currently selected ("all" shows every category).
  const [selectedCategory, setSelectedCategory] = useState("all");
  // Short feedback message shown after adding a preset.
  const [message, setMessage] = useState("");

  // Adds a selected preset habit to the user's personal habit list.
  function handleSelectPreset(habitName) {
    const added = addHabit(habitName);
    if (added) {
      setMessage('Added "' + habitName + '" to My Habits.');
    } else {
      setMessage('"' + habitName + '" is already in your habit list.');
    }
  }

  // Filter categories based on the selected category button.
  const visibleCategories =
    selectedCategory === "all"
      ? HABIT_PRESET_CATEGORIES
      : HABIT_PRESET_CATEGORIES.filter(
          (category) => category.id === selectedCategory
        );

  return (
    <View style={styles.container}>
      <Text style={placeholderStyles.helperText}>
        [Habit Preset Library Placeholder]
      </Text>
      <Text style={styles.title}>Habit Presets</Text>

      {/* Simple category filter buttons */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ maxHeight: 46, marginBottom: 8 }}
      >
        <View style={styles.buttons}>
          <TouchableOpacity
            style={
              selectedCategory === "all"
                ? styles.button
                : placeholderStyles.smallButton
            }
            onPress={() => setSelectedCategory("all")}
          >
            <Text style={styles.buttonText}>All</Text>
          </TouchableOpacity>

          {HABIT_PRESET_CATEGORIES.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={
                selectedCategory === category.id
                  ? styles.button
                  : placeholderStyles.smallButton
              }
              onPress={() => setSelectedCategory(category.id)}
            >
              <Text style={styles.buttonText}>{category.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {message !== "" ? (
        <Text style={placeholderStyles.helperText}>{message}</Text>
      ) : null}

      {/* Predefined habit categories and selectable items */}
      <ScrollView>
        {visibleCategories.map((category) => (
          <View key={category.id}>
            <Text style={styles.title}>{category.title}</Text>

            {category.habits.map((habitName) => {
              const alreadyAdded = hasHabitName(habitName);

              return (
                <View
                  key={habitName}
                  style={[styles.card, alreadyAdded && styles.cardDone]}
                >
                  <View style={placeholderStyles.row}>
                    <Text style={styles.text}>{habitName}</Text>

                    <TouchableOpacity
                      style={
                        alreadyAdded
                          ? placeholderStyles.smallButton
                          : styles.button
                      }
                      disabled={alreadyAdded}
                      onPress={() => handleSelectPreset(habitName)}
                    >
                      <Text style={placeholderStyles.smallButtonText}>
                        {alreadyAdded ? "Added ✅" : "+ Add"}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
