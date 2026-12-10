// Helper functions for dates, streaks, and daily progress.
// All functions here use simple JavaScript so they are easy to read and explain.

// Returns today's local date as "YYYY-MM-DD" (for example: "2026-12-10").
export function getTodayDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

// Takes a date string like "2026-12-10" and returns the day before ("2026-12-09").
export function getPreviousDate(dateString) {
  const parts = dateString.split("-");
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1; // JavaScript months start at 0
  const day = Number(parts[2]);

  const date = new Date(year, month, day);
  date.setDate(date.getDate() - 1);

  const newYear = date.getFullYear();
  const newMonth = String(date.getMonth() + 1).padStart(2, "0");
  const newDay = String(date.getDate()).padStart(2, "0");
  return newYear + "-" + newMonth + "-" + newDay;
}

// Checks if a habit was already completed on a given date (usually today).
export function isDoneOnDate(habit, dateString) {
  if (!habit || !habit.completedDates) {
    return false;
  }
  return habit.completedDates.includes(dateString);
}

// Counts how many days in a row the user completed a habit.
export function calculateStreak(completedDates, today) {
  if (!completedDates || completedDates.length === 0) {
    return 0;
  }

  let streak = 0;
  let checkDate = today;

  // If the user has not checked off today yet, check if they completed yesterday.
  // That way the streak does not reset to 0 before the day is over.
  if (!completedDates.includes(today)) {
    const yesterday = getPreviousDate(today);
    if (completedDates.includes(yesterday)) {
      checkDate = yesterday;
    } else {
      return 0;
    }
  }

  // Keep stepping backwards 1 day at a time while the date is in completedDates.
  while (completedDates.includes(checkDate)) {
    streak = streak + 1;
    checkDate = getPreviousDate(checkDate);
  }

  return streak;
}

// Finds the longest consecutive-day streak ever recorded for a habit.
export function calculateLongestStreak(completedDates) {
  if (!completedDates || completedDates.length === 0) {
    return 0;
  }

  // Make a sorted copy of the dates from oldest to newest.
  const sortedDates = [...completedDates].sort();

  let longest = 1;
  let current = 1;

  for (let i = 1; i < sortedDates.length; i++) {
    const currentDate = sortedDates[i];
    const previousDateInList = sortedDates[i - 1];

    // Skip duplicate dates if any exist.
    if (currentDate === previousDateInList) {
      continue;
    }

    // Check if previousDateInList is exactly 1 day before currentDate.
    if (getPreviousDate(currentDate) === previousDateInList) {
      current = current + 1;
      if (current > longest) {
        longest = current;
      }
    } else {
      current = 1;
    }
  }

  return longest;
}

// Calculates how many habits are done today and the completion percentage.
export function calculateDailyProgress(habits, today) {
  const total = habits.length;

  if (total === 0) {
    return {
      completed: 0,
      total: 0,
      percentage: 0,
    };
  }

  let completed = 0;
  for (let i = 0; i < habits.length; i++) {
    if (isDoneOnDate(habits[i], today)) {
      completed = completed + 1;
    }
  }

  const percentage = Math.round((completed / total) * 100);

  return {
    completed: completed,
    total: total,
    percentage: percentage,
  };
}
