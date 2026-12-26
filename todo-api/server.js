const express = require("express");
const { db, toTodo } = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    zprava: "Todo API běží",
    routy: [
      "GET /todos",
      "GET /todos/:id",
      "POST /todos",
      "PUT /todos/:id",
      "PATCH /todos/:id",
      "DELETE /todos/:id",
    ],
  });
});

app.get("/todos", (req, res) => {
  const hotovo = req.query.hotovo;
  let rows;
  if (hotovo === "true" || hotovo === "false") {
    rows = db
      .prepare("SELECT id, text, hotovo FROM todos WHERE hotovo = ? ORDER BY id")
      .all(hotovo === "true" ? 1 : 0);
  } else {
    rows = db.prepare("SELECT id, text, hotovo FROM todos ORDER BY id").all();
  }
  res.json(rows.map(toTodo));
});

app.get("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ chyba: "id musí být číslo" });
  }
  const row = db.prepare("SELECT id, text, hotovo FROM todos WHERE id = ?").get(id);
  if (!row) return res.status(404).json({ chyba: "Nenalezeno" });
  res.json(toTodo(row));
});

app.post("/todos", (req, res) => {
  const text = String(req.body?.text || "").trim();
  if (!text) {
    return res.status(400).json({ chyba: "Pole text je povinné" });
  }
  const info = db.prepare("INSERT INTO todos (text) VALUES (?)").run(text);
  const row = db.prepare("SELECT id, text, hotovo FROM todos WHERE id = ?").get(info.lastInsertRowid);
  res.status(201).json(toTodo(row));
});

app.put("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const text = String(req.body?.text || "").trim();
  const hotovo = Boolean(req.body?.hotovo);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ chyba: "id musí být číslo" });
  }
  if (!text) {
    return res.status(400).json({ chyba: "Pole text je povinné" });
  }
  const existing = db.prepare("SELECT id FROM todos WHERE id = ?").get(id);
  if (!existing) return res.status(404).json({ chyba: "Nenalezeno" });
  db.prepare("UPDATE todos SET text = ?, hotovo = ? WHERE id = ?").run(text, hotovo ? 1 : 0, id);
  const row = db.prepare("SELECT id, text, hotovo FROM todos WHERE id = ?").get(id);
  res.json(toTodo(row));
});

app.patch("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ chyba: "id musí být číslo" });
  }
  const existing = db.prepare("SELECT id, text, hotovo FROM todos WHERE id = ?").get(id);
  if (!existing) return res.status(404).json({ chyba: "Nenalezeno" });

  const text =
    req.body?.text !== undefined ? String(req.body.text).trim() : existing.text;
  if (!text) {
    return res.status(400).json({ chyba: "Pole text nesmí být prázdné" });
  }
  const hotovo =
    req.body?.hotovo !== undefined ? (req.body.hotovo ? 1 : 0) : existing.hotovo;

  db.prepare("UPDATE todos SET text = ?, hotovo = ? WHERE id = ?").run(text, hotovo, id);
  const row = db.prepare("SELECT id, text, hotovo FROM todos WHERE id = ?").get(id);
  res.json(toTodo(row));
});

app.delete("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ chyba: "id musí být číslo" });
  }
  const info = db.prepare("DELETE FROM todos WHERE id = ?").run(id);
  if (info.changes === 0) return res.status(404).json({ chyba: "Nenalezeno" });
  res.sendStatus(204);
});

app.use((req, res) => {
  res.status(404).json({ chyba: "Nenalezeno" });
});

app.listen(PORT, () => {
  console.log("Běží na http://localhost:" + PORT);
});
