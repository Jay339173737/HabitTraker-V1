// ============================================================================
// FILE: src/data/habitHelper.js
// PURPOSE: Date and streak helpers. Fully defensive so missing `completedDates`
//          never crashes the app.
// ============================================================================

export function formatDate(date) {
  const d = new Date(date);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function getToday() {
  return formatDate(new Date());
}

export function isDoneOnDate(habit, date) {
  if (!habit || !Array.isArray(habit.completedDates)) return false;
  const target = typeof date === "string" ? date : formatDate(date);
  return habit.completedDates.includes(target);
}

export function calculateStreak(habit) {
  if (!habit || !Array.isArray(habit.completedDates)) return 0;
  if (habit.completedDates.length === 0) return 0;

  const set = new Set(habit.completedDates);
  const cursor = new Date();

  // If today isn't checked yet, start from yesterday
  if (!set.has(formatDate(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!set.has(formatDate(cursor))) return 0;
  }

  let streak = 0;
  while (set.has(formatDate(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function calculateLongestStreak(habit) {
  if (!habit || !Array.isArray(habit.completedDates)) return 0;
  if (habit.completedDates.length === 0) return 0;

  const sorted = [...habit.completedDates].sort();
  let longest = 1;
  let current = 1;

  for (let i = 1; i < sorted.length; i += 1) {
    const prev = new Date(sorted[i - 1]);
    const curr = new Date(sorted[i]);
    const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      current += 1;
      if (current > longest) longest = current;
    } else if (diffDays > 1) {
      current = 1;
    }
  }
  return longest;
}
