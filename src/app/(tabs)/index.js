// ============================================================================
// FILE: src/app/(tabs)/index.js
// UI FLOW (Top to Bottom on Home Screen "My Habit Hub"):
//   [1] ScreenHeader          -> Eyebrow + Title + Today's formatted date
//   [2] Quick-Add Card        -> TextInput + Add Habit button + Add Note button
//   [3] Daily Progress Card   -> Circular ProgressRing + headline + counts/pills
//   [4] Motivation Quote Card -> Quote text + author + Refresh button + OFFLINE badge
//   [5] My Habits Section     -> Header + count badge + "Presets ->" link
//                                Then: Loading spinner OR EmptyState OR FlatList of HabitCards
//   [6] My Notes Section      -> Header + count badge + "Manage ->" link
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
import EmptyState from "../../components/EmptyState";
import HabitCard from "../../components/HabitCard";
import ProgressRing from "../../components/ProgressRing";
import ScreenHeader from "../../components/ScreenHeader";
import SectionHeader from "../../components/SectionHeader";
import { useHabits } from "../../data/HabitContext";
import { fetchDailyQuote } from "../../data/api";
import { calculateStreak, isDoneOnDate } from "../../data/habitHelper";
import {
  colors,
  globalStyles as g,
  placeholderStyles as ph,
} from "../../styles/styles";

// Formats "2026-12-16" -> "Wed, Dec 16, 2026" for the UI subtitle.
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

// Formats ISO date -> "Dec 16" for the note preview card.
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

  // Local UI state for the Quick-Add TextInput.
  const [input, setInput] = useState("");

  // Local UI state for the Daily Motivation card.
  const [quote, setQuote] = useState(null);
  const [quoteLoading, setQuoteLoading] = useState(true);

  // Load quote on first screen render.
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

  // Tapping the "Refresh" pill inside the Quote card.
  const refreshQuote = async () => {
    setQuoteLoading(true);
    const q = await fetchDailyQuote();
    setQuote(q);
    setQuoteLoading(false);
  };

  // Tapping "+ Add Habit" -> saves habit, clears input box, list updates.
  const handleAddHabit = () => {
    if (!input.trim()) return;
    addHabit(input);
    setInput("");
  };

  // Tapping "+ Add Note" -> saves note, clears input box, notes preview updates.
  const handleAddNote = () => {
    if (!input.trim()) return;
    addNote(input);
    setInput("");
  };

  return (
    <ScrollView style={g.screen} contentContainerStyle={g.scrollContent}>
      {/* [1] SCREEN HEADER: Eyebrow + Title + Today's Date */}
      <ScreenHeader
        eyebrow="Daily Workspace"
        title="My Habit Hub"
        subtitle={formatDisplayDate(today)}
      />

      {/* [2] QUICK-ADD CARD: input row on top, 2 action buttons below */}
      <View style={ph.quickAddCard}>
        {/* Text input row with pencil icon */}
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

        {/* Two buttons side-by-side: primary purple Habit, soft purple Note */}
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

      {/* [3] DAILY PROGRESS HERO CARD: ring on left, text/pills on right */}
      <View style={ph.heroProgressCard}>
        <View style={ph.heroProgressContent}>
          {/* Circular ring shows percentage visually */}
          <ProgressRing
            size={96}
            stroke={8}
            percentage={dailyProgress.percentage}
          />

          {/* Right-side text block */}
          <View style={ph.heroInfo}>
            <View style={ph.heroDateRow}>
              <Ionicons
                name="calendar-outline"
                size={13}
                color={colors.accentLight}
              />
              <Text style={ph.heroDateText}>Today's Progress</Text>
            </View>

            {/* Headline changes based on 0 habits / all done / in progress */}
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

            {/* Two small summary pills: done count and remaining count */}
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

      {/* [4] MOTIVATION QUOTE CARD */}
      <View style={ph.quoteCard}>
        {/* Top row: label on left, optional OFFLINE badge on right */}
        <View style={ph.quoteTopRow}>
          <View style={ph.quoteLabelRow}>
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={14}
              color={colors.accentLight}
            />
            <Text style={ph.quoteLabel}>Daily Motivation</Text>
          </View>

          {/* OFFLINE badge only shows when fallback quote is used */}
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

        {/* UI STATE: Loading spinner while quote loads */}
        {quoteLoading ? (
          <View style={ph.loadingBox}>
            <ActivityIndicator color={colors.accent} />
            <Text style={ph.loadingText}>Loading daily quote…</Text>
          </View>
        ) : (
          // UI STATE: Loaded quote + author + refresh button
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

      {/* UI STATE 1: Still loading storage -> spinner */}
      {!isLoaded ? (
        <View style={ph.loadingBox}>
          <ActivityIndicator color={colors.accent} />
          <Text style={ph.loadingText}>Loading habits…</Text>
        </View>
      ) : habits.length === 0 ? (
        // UI STATE 2: No habits -> dashed EmptyState card with CTA button
        <EmptyState
          icon="flag-outline"
          title="No habits yet"
          message="Add a habit above or browse Presets to kickstart your routine."
          actionLabel="Browse Presets"
          onAction={() => router.push("/presets")}
        />
      ) : (
        // UI STATE 3: Habits exist -> vertical list of HabitCards
        <FlatList
          data={habits}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => {
            const done = isDoneOnDate(item, today);
            const streak = calculateStreak(item);
            return (
              <HabitCard
                habit={item}
                done={done}
                streak={streak}
                // Tapping checkbox toggles green done state
                onToggle={() => toggleHabit(item.id)}
                // Tapping arrow pushes Details screen with this habit ID
                onOpenDetails={() =>
                  router.push({
                    pathname: "/habit/[id]",
                    params: { id: item.id },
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
        // UI STATE: Empty notes -> dashed EmptyState card
        <EmptyState
          icon="document-text-outline"
          title="No notes saved"
          message="Use the quick-add bar above to capture a thought or reminder."
        />
      ) : (
        // UI STATE: Show up to 3 most recent notes as preview cards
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
