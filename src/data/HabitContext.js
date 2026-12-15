// ============================================================================
// FILE: src/data/HabitContext.js
// PURPOSE: Shared habits/notes state + AsyncStorage persistence.
//          Sanitizes loaded habits so `completedDates` is ALWAYS an array.
// ============================================================================

import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { AppState } from "react-native";
import { getToday, isDoneOnDate } from "./habitHelper";

const STORAGE_KEY = "@habittracker_v1";
const HabitContext = createContext(null);

function makeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function sanitizeHabit(h) {
  return {
    id: h.id || makeId(),
    name: typeof h.name === "string" ? h.name : "Untitled",
    createdAt: h.createdAt || new Date().toISOString(),
    completedDates: Array.isArray(h.completedDates) ? h.completedDates : [],
  };
}

export function HabitProvider({ children }) {
  const [habits, setHabits] = useState([]);
  const [notes, setNotes] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [today, setToday] = useState(getToday());

  const loadFromStorage = useCallback(async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const safeHabits = Array.isArray(parsed.habits)
          ? parsed.habits.map(sanitizeHabit)
          : [];
        const safeNotes = Array.isArray(parsed.notes) ? parsed.notes : [];
        setHabits(safeHabits);
        setNotes(safeNotes);
      }
    } catch (e) {
      console.warn("Failed to load storage", e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  useEffect(() => {
    if (!isLoaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ habits, notes })).catch(
      (e) => console.warn("Failed to save storage", e),
    );
  }, [habits, notes, isLoaded]);

  useEffect(() => {
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") setToday(getToday());
    });
    return () => sub.remove();
  }, []);

  const addHabit = useCallback((input) => {
    // Supports both addHabit("Drink water") and addHabit({ name: "Drink water" })
    const rawName =
      typeof input === "string" ? input : input && input.name ? input.name : "";
    const trimmed = rawName.trim();
    if (!trimmed) return;

    const habit = {
      id: makeId(),
      name: trimmed,
      createdAt: new Date().toISOString(),
      completedDates: [],
    };
    setHabits((prev) => [...prev, habit]);
  }, []);

  const editHabit = useCallback((id, newName) => {
    const trimmed = (newName || "").trim();
    if (!trimmed) return;
    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, name: trimmed } : h)),
    );
  }, []);

  const deleteHabit = useCallback((id) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  }, []);

  const toggleHabit = useCallback((id) => {
    const todayStr = getToday();
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        const dates = Array.isArray(h.completedDates) ? h.completedDates : [];
        const done = dates.includes(todayStr);
        return {
          ...h,
          completedDates: done
            ? dates.filter((d) => d !== todayStr)
            : [...dates, todayStr],
        };
      }),
    );
  }, []);

  const getHabitById = useCallback(
    (id) => habits.find((h) => h.id === id) || null,
    [habits],
  );

  const hasHabitName = useCallback(
    (name) => {
      const target = (name || "").trim().toLowerCase();
      return habits.some((h) => h.name.toLowerCase() === target);
    },
    [habits],
  );

  const addNote = useCallback((text) => {
    const trimmed = (text || "").trim();
    if (!trimmed) return;
    const note = {
      id: makeId(),
      text: trimmed,
      createdAt: new Date().toISOString(),
    };
    setNotes((prev) => [note, ...prev]);
  }, []);

  const editNote = useCallback((id, newText) => {
    const trimmed = (newText || "").trim();
    if (!trimmed) return;
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, text: trimmed } : n)),
    );
  }, []);

  const deleteNote = useCallback((id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const reloadData = useCallback(async () => {
    setIsLoaded(false);
    await loadFromStorage();
    setToday(getToday());
  }, [loadFromStorage]);

  const resetAllData = useCallback(async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setHabits([]);
    setNotes([]);
  }, []);

  const completed = habits.filter((h) => isDoneOnDate(h, today)).length;
  const total = habits.length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  const dailyProgress = { completed, total, percentage };

  return (
    <HabitContext.Provider
      value={{
        habits,
        notes,
        today,
        isLoaded,
        dailyProgress,
        addHabit,
        editHabit,
        deleteHabit,
        toggleHabit,
        getHabitById,
        hasHabitName,
        addNote,
        editNote,
        deleteNote,
        reloadData,
        resetAllData,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
}

export function useHabits() {
  const ctx = useContext(HabitContext);
  if (!ctx) throw new Error("useHabits must be used inside a HabitProvider");
  return ctx;
}
