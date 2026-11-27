// Run with: node sql-injection-demo.js
// Shows why you must never build SQL by gluing in user input.
const sqlite = require("node:sqlite");
const Database = sqlite.Database || sqlite.DatabaseSync;

function freshDatabase() {
  const db = new Database(":memory:");
  db.exec("CREATE TABLE habits (id INTEGER PRIMARY KEY, name TEXT)");
  db.exec("INSERT INTO habits (name) VALUES ('Read 10 pages'), ('Stretch')");
  return db;
}

const evilName = "x'); DROP TABLE habits; --";

// UNSAFE: the user's text becomes part of the SQL command itself
const unsafeDb = freshDatabase();
unsafeDb.exec("INSERT INTO habits (name) VALUES ('" + evilName + "')");
try {
  console.log("Unsafe:", unsafeDb.prepare("SELECT name FROM habits").all());
} catch (error) {
  console.log("Unsafe:", error.message);
}

// SAFE: the ? placeholder keeps the user's text as plain data
const safeDb = freshDatabase();
safeDb.prepare("INSERT INTO habits (name) VALUES (?)").run(evilName);
console.log("Safe:", safeDb.prepare("SELECT name FROM habits").all().map((row) => row.name));
