# nest-todo-api — NestJS + SQL

Todo REST API ke slajdům v `index6.html`. NestJS, TypeORM, SQLite.

## Požadavky

- Node.js **18+**

## Spuštění

```bash
cd nest-todo-api
npm install
npm run start:dev
```

→ [http://localhost:3001/todos](http://localhost:3001/todos)

Soubor `todos.db` vznikne při startu. `synchronize: true` je jen pro učení — v produkci používej migrace.

## Routy

| Metoda | URL | Význam |
|--------|-----|--------|
| GET | `/todos` | Seznam (`?hotovo=true`) |
| GET | `/todos/:id` | Jeden úkol |
| POST | `/todos` | `{ "text": "…" }` |
| PATCH | `/todos/:id` | `{ "text": "…", "hotovo": true }` |
| DELETE | `/todos/:id` | 204 |

## Vyzkoušej

```bash
curl http://localhost:3001/todos
curl -X POST http://localhost:3001/todos \
  -H "Content-Type: application/json" \
  -d '{"text":"Koupit mléko"}'
curl -X POST http://localhost:3001/todos \
  -H "Content-Type: application/json" \
  -d '{}'
```

Prázdný POST vrátí 400 — hlídá `ValidationPipe` a `CreateTodoDto`.
