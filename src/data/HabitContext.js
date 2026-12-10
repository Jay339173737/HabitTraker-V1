// Shared state for the whole app using React Context, useState, and useEffect.
// This replaces the old class component and forceUpdate() method.

import React, { createContext, useContext, useEffect, useState } from "react";
import { AppState } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { calculateDailyProgress, getTodayDate } from "./habitHelper";

const HABITS_STORAGE_KEY = "my_habits_data";
const NOTES_STORAGE_KEY = "my_notes_data";

const HabitContext = createContext();

export function HabitProvider({ children }) {
  // Application state stored with useState
  const [habits, setHabits] = useState([]);
  const [notes, setNotes] = useState([]);
  const [today, setToday] = useState(getTodayDate());
  const [isLoaded, setIsLoaded] = useState(false);

  // Loads habits and notes from AsyncStorage (device storage)
  async function loadSavedData() {
    try {
      const savedHabitsText = await AsyncStorage.getItem(HABITS_STORAGE_KEY);
      const savedNotesText = await AsyncStorage.getItem(NOTES_STORAGE_KEY);

      if (savedHabitsText !== null) {
        setHabits(JSON.parse(savedHabitsText));
      }

      if (savedNotesText !== null) {
        setNotes(JSON.parse(savedNotesText));
      }

      setToday(getTodayDate());
    } catch (error) {
      console.log("Error loading saved data:", error);
    } finally {
      setIsLoaded(true);
    }
  }

  // LIFECYCLE 1: Run once when the app starts to restore saved data.
  useEffect(() => {
    loadSavedData();
  }, []);

  // LIFECYCLE 2: Save habits to AsyncStorage whenever the habits array changes.
  useEffect(() => {
    if (!isLoaded) {
      return; // Do not overwrite saved data before initial loading finishes.
    }

    async function saveHabits() {
      try {
        await AsyncStorage.setItem(HABITS_STORAGE_KEY, JSON.stringify(habits));
      } catch (error) {
        console.log("Error saving habits:", error);
      }
    }

    saveHabits();
  }, [habits, isLoaded]);

  // LIFECYCLE 3: Save notes to AsyncStorage whenever the notes array changes.
  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    async function saveNotes() {
      try {
        await AsyncStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
      } catch (error) {
        console.log("Error saving notes:", error);
      }
    }

    saveNotes();
  }, [notes, isLoaded]);

  // LIFECYCLE 4: Refresh today's date whenever the user returns to the app.
  // Includes proper cleanup so the listener is removed when unmounted.
  useEffect(() => {
    const subscription = AppState.addEventListener("change", (nextState) => {
      if (nextState === "active") {
        setToday(getTodayDate());
      }
    });

    // Cleanup function: removes the listener when the provider unmounts.
    return () => {
      subscription.remove();
    };
  }, []);

  // --- HABIT FUNCTIONS ---

  // Checks if the user already has an active habit with the same name.
  function hasHabitName(name) {
    const cleanName = name.trim().toLowerCase();
    for (let i = 0; i < habits.length; i++) {
      if (habits[i].name.trim().toLowerCase() === cleanName) {
        return true;
      }
    }
    return false;
  }

  // Creates a new habit and adds it to the top of the list.
  // Returns true if added, or false if the name is empty or already exists.
  function addHabit(name) {
    const cleanName = name.trim();
    if (cleanName === "") {
      return false;
    }

    // Prevent duplicate active habits (works for both manual input and presets).
    if (hasHabitName(cleanName)) {
      return false;
    }

    const newHabit = {
      id: String(Date.now()) + "_" + Math.floor(Math.random() * 10000),
      name: cleanName,
      createdAt: today,
      completedDates: [], // Starts with 0 streak and incomplete status
    };

    setHabits((prevHabits) => [newHabit, ...prevHabits]);
    return true;
  }

  // Updates the name of an existing habit.
  function editHabit(id, newName) {
    const cleanName = newName.trim();
    if (cleanName === "") {
      return;
    }

    const updatedList = habits.map((habit) => {
      if (habit.id === id) {
        return {
          ...habit,
          name: cleanName,
        };
      }
      return habit;
    });

    setHabits(updatedList);
  }

  // Removes a habit from the list by its id.
  function deleteHabit(id) {
    const updatedList = habits.filter((habit) => habit.id !== id);
    setHabits(updatedList);
  }

  // Marks a habit as done or not done for today.
  function toggleHabit(id) {
    const updatedList = habits.map((habit) => {
      if (habit.id !== id) {
        return habit;
      }

      const alreadyDoneToday = habit.completedDates.includes(today);
      let newDates;

      if (alreadyDoneToday) {
        // Remove today's date if it was already checked
        newDates = habit.completedDates.filter((date) => date !== today);
      } else {
        // Add today's date to the completion history
        newDates = [...habit.completedDates, today];
      }

      return {
        ...habit,
        completedDates: newDates,
      };
    });

    setHabits(updatedList);
  }

  // Finds a single habit by its id (used by the Habit Details screen).
  function getHabitById(id) {
    return habits.find((habit) => habit.id === id);
  }

  // --- NOTE FUNCTIONS ---

  // Creates a new note and adds it to the top of the list.
  function addNote(text) {
    const cleanText = text.trim();
    if (cleanText === "") {
      return;
    }

    const newNote = {
      id: String(Date.now()),
      text: cleanText,
      createdAt: new Date().toLocaleString(),
    };

    setNotes([newNote, ...notes]);
  }

  // Edits an existing note's text.
  function editNote(id, newText) {
    const cleanText = newText.trim();
    if (cleanText === "") {
      return;
    }

    const updatedList = notes.map((note) => {
      if (note.id === id) {
        return {
          ...note,
          text: cleanText,
        };
      }
      return note;
    });

    setNotes(updatedList);
  }

  // Deletes a note by its id.
  function deleteNote(id) {
    const updatedList = notes.filter((note) => note.id !== id);
    setNotes(updatedList);
  }

  // --- STORAGE UTILITY FUNCTIONS ---

  // Clears all saved habits and notes from AsyncStorage and state.
  async function resetAllData() {
    try {
      await AsyncStorage.multiRemove([HABITS_STORAGE_KEY, NOTES_STORAGE_KEY]);
      setHabits([]);
      setNotes([]);
    } catch (error) {
      console.log("Error clearing storage:", error);
    }
  }

  // Calculate today's overall progress across all habits.
  const dailyProgress = calculateDailyProgress(habits, today);

  return (
    <HabitContext.Provider
      value={{
        habits,
        notes,
        today,
        isLoaded,
        dailyProgress,
        hasHabitName,
        addHabit,
        editHabit,
        deleteHabit,
        toggleHabit,
        getHabitById,
        addNote,
        editNote,
        deleteNote,
        reloadData: loadSavedData,
        resetAllData,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
}

// Simple helper hook so any screen can easily access the shared state.
export function useHabits() {
  return useContext(HabitContext);
}
