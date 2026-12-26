const path = require("path");
const Database = require("better-sqlite3");

const db = new Database(path.join(__dirname, "shop.db"));
db.pragma("foreign_keys = ON");

db.exec(`
  DROP TABLE IF EXISTS todo_tags;
  DROP TABLE IF EXISTS tags;
  DROP TABLE IF EXISTS todos;
  DROP TABLE IF EXISTS users;
  DROP TABLE IF EXISTS ucty;

  CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    jmeno TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE
  );

  CREATE TABLE todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    text TEXT NOT NULL,
    hotovo INTEGER NOT NULL DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE tags (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nazev TEXT NOT NULL UNIQUE
  );

  CREATE TABLE todo_tags (
    todo_id INTEGER NOT NULL,
    tag_id INTEGER NOT NULL,
    PRIMARY KEY (todo_id, tag_id),
    FOREIGN KEY (todo_id) REFERENCES todos(id),
    FOREIGN KEY (tag_id) REFERENCES tags(id)
  );

  CREATE TABLE ucty (
    id INTEGER PRIMARY KEY,
    zustatek INTEGER NOT NULL
  );

  CREATE INDEX idx_todos_user ON todos(user_id);
`);

const insertUser = db.prepare("INSERT INTO users (jmeno, email) VALUES (?, ?)");
const anna = insertUser.run("Anna", "anna@example.cz");
const petr = insertUser.run("Petr", "petr@example.cz");
insertUser.run("Eva", "eva@example.cz");

const insertTodo = db.prepare("INSERT INTO todos (user_id, text) VALUES (?, ?)");
const t1 = insertTodo.run(anna.lastInsertRowid, "Nakoupit");
const t2 = insertTodo.run(anna.lastInsertRowid, "Naučit JOIN");
insertTodo.run(petr.lastInsertRowid, "Napsat API");

const insertTag = db.prepare("INSERT INTO tags (nazev) VALUES (?)");
const obchod = insertTag.run("obchod");
const skola = insertTag.run("skola");
db.prepare("INSERT INTO todo_tags (todo_id, tag_id) VALUES (?, ?)").run(t1.lastInsertRowid, obchod.lastInsertRowid);
db.prepare("INSERT INTO todo_tags (todo_id, tag_id) VALUES (?, ?)").run(t2.lastInsertRowid, skola.lastInsertRowid);

db.prepare("INSERT INTO ucty (id, zustatek) VALUES (?, ?)").run(1, 1000);
db.prepare("INSERT INTO ucty (id, zustatek) VALUES (?, ?)").run(2, 200);

console.log("=== INNER JOIN todos + users ===");
console.table(
  db.prepare(`
    SELECT todos.id, todos.text, users.jmeno
    FROM todos
    JOIN users ON users.id = todos.user_id
    ORDER BY todos.id
  `).all()
);

console.log("=== LEFT JOIN users + todos (Eva nemá úkol) ===");
console.table(
  db.prepare(`
    SELECT users.jmeno, todos.text
    FROM users
    LEFT JOIN todos ON todos.user_id = users.id
    ORDER BY users.id, todos.id
  `).all()
);

console.log("=== M:N úkoly a štítky ===");
console.table(
  db.prepare(`
    SELECT todos.text, tags.nazev AS stitek
    FROM todo_tags
    JOIN todos ON todos.id = todo_tags.todo_id
    JOIN tags ON tags.id = todo_tags.tag_id
    ORDER BY todos.id
  `).all()
);

console.log("=== GROUP BY počet úkolů ===");
console.table(
  db.prepare(`
    SELECT users.jmeno, COUNT(todos.id) AS pocet
    FROM users
    LEFT JOIN todos ON todos.user_id = users.id
    GROUP BY users.id, users.jmeno
    ORDER BY pocet DESC
  `).all()
);

const prevod = db.transaction((z, na, castka) => {
  db.prepare("UPDATE ucty SET zustatek = zustatek - ? WHERE id = ?").run(castka, z);
  db.prepare("UPDATE ucty SET zustatek = zustatek + ? WHERE id = ?").run(castka, na);
});
prevod(1, 2, 200);

console.log("=== Transakce: převod 200 z účtu 1 na 2 ===");
console.table(db.prepare("SELECT * FROM ucty ORDER BY id").all());

try {
  insertTodo.run(99, "Sirotek");
} catch (err) {
  console.log("=== FK ochrana ===");
  console.log("INSERT s user_id 99 selhal:", err.message);
}

db.close();
