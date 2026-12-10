// Predefined Habit Preset Library.
// Kept separate from the user's personal habit data in HabitContext.
// Uses simple JavaScript arrays and objects so it is easy to read and update.

export const HABIT_PRESET_CATEGORIES = [
  {
    id: "health",
    title: "Health & Fitness",
    habits: [
      "Drink water",
      "Exercise",
      "Walk 30 minutes",
      "Sleep early",
    ],
  },
  {
    id: "productivity",
    title: "Productivity",
    habits: [
      "Study for 1 hour",
      "Read 10 pages",
      "Plan my day",
      "Avoid distractions",
    ],
  },
  {
    id: "personal",
    title: "Personal Development",
    habits: [
      "Journal",
      "Meditate",
      "Learn something new",
      "Practice a skill",
    ],
  },
];
