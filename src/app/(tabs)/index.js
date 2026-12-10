// Main Habits Screen (Home Tab).
// Preserves the existing UI layout and styles from src/app/app.js
// while using React hooks, shared Context, date-based streaks, and API fetching.

import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { router } from "expo-router";
import { useHabits } from "../../data/HabitContext";
import { calculateStreak, isDoneOnDate } from "../../data/habitHelper";
import { fetchDailyQuote, getOfflineQuote } from "../../data/api";
import { placeholderStyles, styles } from "../../styles/styles";

export default function HomeScreen() {
  // Local state for the text input box
  const [text, setText] = useState("");

  // Local state for the motivational quote API
  const [quote, setQuote] = useState(null);
  const [loadingQuote, setLoadingQuote] = useState(true);
  const [quoteError, setQuoteError] = useState("");
  const [isOffline, setIsOffline] = useState(false);

  // Shared state and functions from HabitContext
  const {
    habits,
    notes,
    today,
    isLoaded,
    dailyProgress,
    addHabit,
    addNote,
    toggleHabit,
  } = useHabits();

  // Loads a quote from the external API.
  // If offline or an error happens, it loads the last saved offline quote instead.
  async function loadQuote() {
    setLoadingQuote(true);
    setQuoteError("");

    try {
      const freshQuote = await fetchDailyQuote();
      setQuote(freshQuote);
      setIsOffline(false);
    } catch (error) {
      setIsOffline(true);
      setQuoteError("Offline or network error. Showing saved quote.");
      const backupQuote = await getOfflineQuote();
      setQuote(backupQuote);
    } finally {
      setLoadingQuote(false);
    }
  }

  // Run once when the Home screen opens to fetch a motivational quote.
  useEffect(() => {
    let isMounted = true;

    async function loadInitialQuote() {
      setLoadingQuote(true);
      try {
        const freshQuote = await fetchDailyQuote();
        if (isMounted) {
          setQuote(freshQuote);
          setIsOffline(false);
        }
      } catch (error) {
        const backupQuote = await getOfflineQuote();
        if (isMounted) {
          setIsOffline(true);
          setQuoteError("Offline or network error. Showing saved quote.");
          setQuote(backupQuote);
        }
      } finally {
        if (isMounted) {
          setLoadingQuote(false);
        }
      }
    }

    loadInitialQuote();

    // Cleanup function: prevents updating state if the user leaves this screen.
    return () => {
      isMounted = false;
    };
  }, []);

  function handleAddHabit() {
    if (text.trim() === "") {
      return;
    }
    addHabit(text);
    setText("");
  }

  function handleAddNote() {
    if (text.trim() === "") {
      return;
    }
    addNote(text);
    setText("");
  }

  // Navigates to the Habit Details screen and passes the habit id in the URL.
  function openHabitDetails(habitId) {
    router.push({
      pathname: "/habit/[id]",
      params: { id: habitId },
    });
  }

  return (
    <View style={styles.container}>
      {/* Original input and buttons */}
      <TextInput
        style={styles.input}
        placeholder="Type a habit or a note..."
        placeholderTextColor="gray"
        value={text}
        onChangeText={setText}
      />

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.button} onPress={handleAddHabit}>
          <Text style={styles.buttonText}>Add Habit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={handleAddNote}>
          <Text style={styles.buttonText}>Add Note</Text>
        </TouchableOpacity>
      </View>

      <ScrollView>
        {/* [PLACEHOLDER UI - Daily Progress Area] */}
        <Text style={styles.title}>Daily Progress</Text>
        <View style={styles.card}>
          <Text style={placeholderStyles.helperText}>Date: {today}</Text>
          <Text style={styles.text}>
            Completed: {dailyProgress.completed} / {dailyProgress.total} (
            {dailyProgress.percentage}%)
          </Text>
        </View>

        {/* [PLACEHOLDER UI - External API Motivation Area] */}
        <View style={placeholderStyles.row}>
          <Text style={styles.title}>Daily Motivation</Text>
          <TouchableOpacity
            style={placeholderStyles.smallButton}
            onPress={loadQuote}
            disabled={loadingQuote}
          >
            <Text style={placeholderStyles.smallButtonText}>
              {loadingQuote ? "Loading..." : "Refresh"}
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.card}>
          {loadingQuote && !quote ? (
            <ActivityIndicator color="#7C5CFF" />
          ) : quote ? (
            <>
              <Text style={styles.text}>&ldquo;{quote.quote}&rdquo;</Text>
              <Text style={styles.streak}>— {quote.author}</Text>
            </>
          ) : null}

          {isOffline && quoteError !== "" ? (
            <Text style={placeholderStyles.errorText}>{quoteError}</Text>
          ) : null}
        </View>

        {/* Original My Habits section */}
        <View style={placeholderStyles.row}>
          <Text style={styles.title}>My Habits</Text>
          <TouchableOpacity
            style={placeholderStyles.smallButton}
            onPress={() => router.push("/presets")}
          >
            <Text style={placeholderStyles.smallButtonText}>Presets</Text>
          </TouchableOpacity>
        </View>
        {!isLoaded ? (
          <Text style={placeholderStyles.helperText}>Loading habits...</Text>
        ) : habits.length === 0 ? (
          <Text style={placeholderStyles.helperText}>
            No habits yet. Type one above and press Add Habit.
          </Text>
        ) : (
          habits.map((habit) => {
            const doneToday = isDoneOnDate(habit, today);
            const streak = calculateStreak(habit.completedDates, today);

            return (
              <View
                key={habit.id}
                style={[styles.card, doneToday && styles.cardDone]}
              >
                <View style={placeholderStyles.row}>
                  <TouchableOpacity
                    style={{ flex: 1 }}
                    onPress={() => toggleHabit(habit.id)}
                  >
                    <Text style={styles.text}>
                      {doneToday ? "✅" : "⬜"} {habit.name}
                    </Text>
                    <Text style={styles.streak}>🔥 Streak: {streak}</Text>
                  </TouchableOpacity>

                  {/* [PLACEHOLDER UI - Button to open Habit Details screen] */}
                  <TouchableOpacity
                    style={placeholderStyles.smallButton}
                    onPress={() => openHabitDetails(habit.id)}
                  >
                    <Text style={placeholderStyles.smallButtonText}>
                      Details
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })
        )}

        {/* Original My Notes section */}
        <View style={placeholderStyles.row}>
          <Text style={styles.title}>My Notes</Text>
          <TouchableOpacity
            style={placeholderStyles.smallButton}
            onPress={() => router.push("/notes")}
          >
            <Text style={placeholderStyles.smallButtonText}>Manage</Text>
          </TouchableOpacity>
        </View>
        {notes.length === 0 ? (
          <Text style={placeholderStyles.helperText}>No notes yet.</Text>
        ) : (
          notes.map((note) => (
            <View key={note.id} style={styles.card}>
              <Text style={styles.text}>{note.text}</Text>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}
