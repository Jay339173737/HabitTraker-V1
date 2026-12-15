// ============================================================================
// FILE: src/app/(tabs)/index.js
// UI FLOW (Top to Bottom on Home Screen "My Habit Hub"):
//   [1] ScreenHeader          -> Eyebrow + Title + Today's formatted date
//   [2] Quick-Add Card        -> TextInput + Add Habit + Add Note buttons
//   [3] Daily Progress Card   -> Circular ProgressRing + headline + counts
//   [4] Motivation Quote Card -> Quote + author + Refresh + OFFLINE badge
//   [5] My Habits Section     -> Header + count + "Presets ->" link
//                                Then: Loading OR EmptyState OR FlatList(HabitCard)
//   [6] My Notes Section      -> Header + count + "Manage ->" link
//                                Then: EmptyState OR up to 3 note preview cards
// ============================================================================

import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// Default imports — must match `export default` in each component file
import EmptyState from "../../components/EmptyState";
import HabitCard from "../../components/HabitCard";
import ProgressRing from "../../components/ProgressRing";
import ScreenHeader from "../../components/ScreenHeader";
import SectionHeader from "../../components/SectionHeader";

// Shared state & actions from Context
import { useHabits } from "../../data/HabitContext";
import { fetchDailyQuote } from "../../data/api";
import { calculateStreak, isDoneOnDate } from "../../data/habitHelper";

import {
  colors,
  globalStyles as g,
  placeholderStyles as ph,
} from "../../styles/styles";

// Formats "2026-12-16" -> "Wed, Dec 16, 2026"
function formatDisplayDate(dateStr) {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// Formats ISO timestamp -> "Dec 16" for note preview cards
function formatNotePreviewTime(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export default function HomeScreen() {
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

  // Local UI state for quick-add input
  const [input, setInput] = useState("");

  // Local UI state for Daily Motivation quote
  const [quote, setQuote] = useState(null);
  const [quoteLoading, setQuoteLoading] = useState(true);

  // Fetch quote once on mount
  useEffect(() => {
    let mounted = true;

    (async () => {
      setQuoteLoading(true);
      const q = await fetchDailyQuote();

      if (mounted) {
        setQuote(q);
        setQuoteLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  // Refresh quote when user taps Refresh
  const refreshQuote = async () => {
    setQuoteLoading(true);
    const q = await fetchDailyQuote();
    setQuote(q);
    setQuoteLoading(false);
  };

  // Quick-add habit
  const handleAddHabit = () => {
    if (!input.trim()) return;
    addHabit(input);
    setInput("");
  };

  // Quick-add note
  const handleAddNote = () => {
    if (!input.trim()) return;
    addNote(input);
    setInput("");
  };

  return (
    <ScrollView style={g.screen} contentContainerStyle={g.scrollContent}>
      {/* [1] SCREEN HEADER */}
      <ScreenHeader
        eyebrow="Daily Workspace"
        title="My Habit Hub"
        subtitle={formatDisplayDate(today)}
      />

      {/* [2] QUICK-ADD CARD */}
      <View style={ph.quickAddCard}>
        <View style={ph.quickInputRow}>
          <Ionicons
            name="create-outline"
            size={18}
            color={colors.accentLight}
            style={ph.quickInputIcon}
          />
          <TextInput
            style={ph.quickInput}
            placeholder="Type a habit or a note..."
            placeholderTextColor={colors.textDim}
            value={input}
            onChangeText={setInput}
          />
        </View>

        <View style={ph.quickActionsRow}>
          <TouchableOpacity
            style={ph.quickBtn}
            onPress={handleAddHabit}
            activeOpacity={0.85}
          >
            <Ionicons name="add-circle-outline" size={16} color={colors.text} />
            <Text style={ph.quickBtnText}>Add Habit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[ph.quickBtn, ph.quickBtnAlt]}
            onPress={handleAddNote}
            activeOpacity={0.85}
          >
            <Ionicons
              name="document-text-outline"
              size={16}
              color={colors.accentLight}
            />
            <Text style={ph.quickBtnAltText}>Add Note</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* [3] DAILY PROGRESS HERO CARD */}
      <View style={ph.heroProgressCard}>
        <View style={ph.heroProgressContent}>
          <ProgressRing
            size={96}
            stroke={8}
            percentage={dailyProgress.percentage}
          />

          <View style={ph.heroInfo}>
            <View style={ph.heroDateRow}>
              <Ionicons
                name="calendar-outline"
                size={13}
                color={colors.accentLight}
              />
              <Text style={ph.heroDateText}>Today's Progress</Text>
            </View>

            <Text style={ph.heroHeadline}>
              {dailyProgress.total === 0
                ? "Start a habit"
                : dailyProgress.completed === dailyProgress.total
                  ? "All done! 🔥"
                  : "Keep the momentum"}
            </Text>

            <Text style={ph.heroSub}>
              {dailyProgress.completed} of {dailyProgress.total} completed
            </Text>

            <View style={ph.heroPillsRow}>
              <View style={ph.miniPill}>
                <Ionicons
                  name="checkmark-done"
                  size={12}
                  color={colors.doneText}
                />
                <Text style={ph.miniPillText}>
                  {dailyProgress.completed} done
                </Text>
              </View>

              <View style={ph.miniPill}>
                <Ionicons name="time-outline" size={12} color={colors.amber} />
                <Text style={ph.miniPillText}>
                  {Math.max(0, dailyProgress.total - dailyProgress.completed)}{" "}
                  left
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* [4] DAILY MOTIVATION QUOTE CARD */}
      <View style={ph.quoteCard}>
        <View style={ph.quoteTopRow}>
          <View style={ph.quoteLabelRow}>
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={14}
              color={colors.accentLight}
            />
            <Text style={ph.quoteLabel}>Daily Motivation</Text>
          </View>

          {!quoteLoading && quote?.offline ? (
            <View style={ph.offlineBadge}>
              <Ionicons
                name="cloud-offline-outline"
                size={11}
                color={colors.dangerText}
              />
              <Text style={ph.offlineBadgeText}>OFFLINE</Text>
            </View>
          ) : null}
        </View>

        {quoteLoading ? (
          <View style={ph.loadingBox}>
            <ActivityIndicator color={colors.accent} />
            <Text style={ph.loadingText}>Loading daily quote…</Text>
          </View>
        ) : (
          <>
            <Text style={ph.quoteText}>
              “{quote?.text || "Stay consistent."}”
            </Text>
            <View style={ph.quoteBottomRow}>
              <Text style={ph.quoteAuthor}>— {quote?.author || "Unknown"}</Text>
              <TouchableOpacity
                style={ph.refreshBtn}
                onPress={refreshQuote}
                activeOpacity={0.8}
              >
                <Ionicons
                  name="refresh-outline"
                  size={13}
                  color={colors.accentLight}
                />
                <Text style={ph.refreshBtnText}>Refresh</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>

      {/* [5] MY HABITS SECTION */}
      <SectionHeader
        title="My Habits"
        count={habits.length}
        actionLabel="Presets"
        onAction={() => router.push("/presets")}
      />

      {!isLoaded ? (
        <View style={ph.loadingBox}>
          <ActivityIndicator color={colors.accent} />
          <Text style={ph.loadingText}>Loading habits…</Text>
        </View>
      ) : habits.length === 0 ? (
        <EmptyState
          icon="flag-outline"
          title="No habits yet"
          message="Add a habit above or browse Presets to kickstart your routine."
          actionLabel="Browse Presets"
          onAction={() => router.push("/presets")}
        />
      ) : (
        <FlatList
          data={habits}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => {
            // Defensive fallback in case old data is missing completedDates
            const safeItem = {
              ...item,
              completedDates: Array.isArray(item.completedDates)
                ? item.completedDates
                : [],
            };
            const done = isDoneOnDate(safeItem, today);
            const streak = calculateStreak(safeItem);

            return (
              <HabitCard
                habit={safeItem}
                done={done}
                streak={streak}
                onToggle={() => toggleHabit(safeItem.id)}
                onOpenDetails={() =>
                  router.push({
                    pathname: "/habit/[id]",
                    params: { id: safeItem.id },
                  })
                }
              />
            );
          }}
        />
      )}

      {/* [6] MY NOTES PREVIEW SECTION */}
      <SectionHeader
        title="My Notes"
        count={notes.length}
        actionLabel="Manage"
        onAction={() => router.push("/notes")}
      />

      {notes.length === 0 ? (
        <EmptyState
          icon="document-text-outline"
          title="No notes saved"
          message="Use the quick-add bar above to capture a thought or reminder."
        />
      ) : (
        notes.slice(0, 3).map((note) => (
          <View key={note.id} style={ph.noteCard}>
            <View style={ph.noteHeaderRow}>
              <View style={ph.noteTimeRow}>
                <Ionicons
                  name="time-outline"
                  size={12}
                  color={colors.textDim}
                />
                <Text style={ph.noteMeta}>
                  {formatNotePreviewTime(note.createdAt)}
                </Text>
              </View>
            </View>
            <Text style={ph.noteText} numberOfLines={3}>
              {note.text}
            </Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}
