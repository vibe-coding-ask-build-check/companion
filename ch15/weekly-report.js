// Weekly habit report: reads your Habit Tracker database and writes a summary file.
// Run with:  node weekly-report.js "path/to/habits.db"
const fs = require("node:fs");
const sqlite = require("node:sqlite");
const Database = sqlite.Database || sqlite.DatabaseSync;

const dbPath = process.argv[2];
if (!dbPath || !fs.existsSync(dbPath)) {
  console.log("Please give me the path to habits.db, e.g.  node weekly-report.js ../habit-tracker/habits.db");
  process.exit(1);
}

// Open read-only, so this script can never change your data
const db = new Database(dbPath, { readOnly: true });

function dayString(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// The last 7 days, including today
const days = [];
for (let i = 6; i >= 0; i--) {
  const day = new Date();
  day.setDate(day.getDate() - i);
  days.push(dayString(day));
}

const habits = db.prepare("SELECT id, name FROM habits ORDER BY id").all();
const countDone = db.prepare("SELECT COUNT(*) AS done FROM checkins WHERE habit_id = ? AND day >= ? AND day <= ?");

const lines = [`Habit report for ${days[0]} to ${days[6]}`, ""];
for (const habit of habits) {
  const done = countDone.get(habit.id, days[0], days[6]).done;
  const bar = "#".repeat(done) + ".".repeat(7 - done);
  lines.push(`${bar}  ${done}/7  ${habit.name}`);
}
if (habits.length === 0) {
  lines.push("No habits yet.");
}

const report = lines.join("\n");
fs.writeFileSync("habit-report.txt", report + "\n");
console.log(report);
console.log("\nSaved to habit-report.txt");
