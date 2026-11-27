// Date and streak helpers, kept in their own file so they're easy to test.

// A date as text, like "2026-11-23", using the computer's own clock
function dayString(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// Counts how many days in a row a habit was done, ending today (or yesterday)
function countStreak(doneDays, today) {
  const done = new Set(doneDays);
  const day = new Date(today);
  if (!done.has(dayString(day))) {
    day.setDate(day.getDate() - 1); // not done yet today? the streak can still be alive from yesterday
  }
  let streak = 0;
  while (done.has(dayString(day))) {
    streak = streak + 1;
    day.setDate(day.getDate() - 1);
  }
  return streak;
}

module.exports = { dayString, countStreak };
