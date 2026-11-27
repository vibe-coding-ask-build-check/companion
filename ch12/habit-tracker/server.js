// Habit Tracker server: the "back end".
// Uses only tools built into Node.js: no packages to install.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const sqlite = require("node:sqlite");

// Newer Node versions call the class Database; older ones call it DatabaseSync.
const Database = sqlite.Database || sqlite.DatabaseSync;

const PORT = 3000;
const db = new Database(path.join(__dirname, "habits.db"));

// ---------- Database setup ----------
db.exec(`
  CREATE TABLE IF NOT EXISTS habits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    created TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS checkins (
    habit_id INTEGER NOT NULL,
    day TEXT NOT NULL,
    PRIMARY KEY (habit_id, day)
  );
`);

// ---------- Helpers ----------
const { dayString, countStreak } = require("./streak.js");

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

// Reads the body of a request (the data the page sent us) as JSON
function readJson(req) {
  return new Promise((resolve) => {
    let body = "";
    req.on("data", (chunk) => {
      body = body + chunk;
      if (body.length > 10000) {
        req.destroy(); // refuse anything suspiciously large
      }
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(body || "{}"));
      } catch {
        resolve(null);
      }
    });
  });
}

// ---------- The API: what the page can ask the server to do ----------
function listHabits() {
  const today = new Date();
  const habits = db.prepare("SELECT id, name FROM habits ORDER BY id").all();
  const getDays = db.prepare("SELECT day FROM checkins WHERE habit_id = ?");
  return habits.map((habit) => {
    const days = getDays.all(habit.id).map((row) => row.day);
    return {
      id: habit.id,
      name: habit.name,
      doneToday: days.includes(dayString(today)),
      streak: countStreak(days, today)
    };
  });
}

async function handleApi(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const parts = url.pathname.split("/").filter((part) => part !== ""); // e.g. ["api", "habits", "3", "checkin"]

  // GET /api/habits  -> list every habit
  if (req.method === "GET" && parts.length === 2) {
    return sendJson(res, 200, listHabits());
  }

  // POST /api/habits  -> add a habit
  if (req.method === "POST" && parts.length === 2) {
    const data = await readJson(req);
    const name = data && typeof data.name === "string" ? data.name.trim() : "";
    if (name.length < 1 || name.length > 60) {
      return sendJson(res, 400, { error: "Habit name must be 1 to 60 characters." });
    }
    db.prepare("INSERT INTO habits (name, created) VALUES (?, ?)").run(name, dayString(new Date()));
    return sendJson(res, 201, listHabits());
  }

  const id = Number(parts[2]);
  if (!Number.isInteger(id)) {
    return sendJson(res, 404, { error: "Not found." });
  }

  // POST /api/habits/3/checkin  -> tick or untick today
  if (req.method === "POST" && parts[3] === "checkin") {
    const today = dayString(new Date());
    const existing = db.prepare("SELECT 1 FROM checkins WHERE habit_id = ? AND day = ?").get(id, today);
    if (existing) {
      db.prepare("DELETE FROM checkins WHERE habit_id = ? AND day = ?").run(id, today);
    } else {
      db.prepare("INSERT INTO checkins (habit_id, day) VALUES (?, ?)").run(id, today);
    }
    return sendJson(res, 200, listHabits());
  }

  // DELETE /api/habits/3  -> remove a habit and its history
  if (req.method === "DELETE" && parts.length === 3) {
    db.prepare("DELETE FROM checkins WHERE habit_id = ?").run(id);
    db.prepare("DELETE FROM habits WHERE id = ?").run(id);
    return sendJson(res, 200, listHabits());
  }

  return sendJson(res, 404, { error: "Not found." });
}

// ---------- The web server ----------
const server = http.createServer(async (req, res) => {
  try {
    if (req.url === "/api/habits" || req.url.startsWith("/api/habits/")) {
      return await handleApi(req, res);
    }
    if (req.method === "GET" && (req.url === "/" || req.url === "/index.html")) {
      const page = fs.readFileSync(path.join(__dirname, "public", "index.html"));
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      return res.end(page);
    }
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
  } catch (error) {
    console.error(error);
    sendJson(res, 500, { error: "Something went wrong on the server." });
  }
});

// "127.0.0.1" means only this computer can visit the app
server.listen(PORT, "127.0.0.1", () => {
  console.log(`Habit Tracker running at http://localhost:${PORT}`);
});

