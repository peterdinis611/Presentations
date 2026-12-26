const path = require("path");
const Database = require("better-sqlite3");

const db = new Database(path.join(__dirname, "todos.db"));

db.exec(`
  CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    text TEXT NOT NULL,
    hotovo INTEGER NOT NULL DEFAULT 0
  )
`);

const count = db.prepare("SELECT COUNT(*) AS n FROM todos").get().n;
if (count === 0) {
  const insert = db.prepare("INSERT INTO todos (text, hotovo) VALUES (?, ?)");
  insert.run("Naučit Node", 0);
  insert.run("Napsat REST API", 0);
  insert.run("Připojit SQLite", 1);
}

function toTodo(row) {
  if (!row) return null;
  return { id: row.id, text: row.text, hotovo: Boolean(row.hotovo) };
}

module.exports = { db, toTodo };
