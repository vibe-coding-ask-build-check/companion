// Run with: node test-streak.js
const { dayString, countStreak } = require("./streak.js");

function check(label, actual, expected) {
  if (actual === expected) {
    console.log(`✅ ${label}`);
  } else {
    console.log(`❌ ${label}: expected ${expected}, got ${actual}`);
  }
}

const today = new Date(2026, 10, 23); // November 23, 2026

check("date format", dayString(today), "2026-11-23");
check("never done", countStreak([], today), 0);
check("done today only", countStreak(["2026-11-23"], today), 1);
check("three days in a row", countStreak(["2026-11-21", "2026-11-22", "2026-11-23"], today), 3);
check("not done yet today, alive from yesterday", countStreak(["2026-11-21", "2026-11-22"], today), 2);
check("missed yesterday breaks it", countStreak(["2026-11-20", "2026-11-21", "2026-11-23"], today), 1);
check("across a month boundary", countStreak(["2026-10-31", "2026-11-01"], new Date(2026, 10, 1)), 2);
check("across a year boundary", countStreak(["2026-12-31", "2027-01-01"], new Date(2027, 0, 1)), 2);
