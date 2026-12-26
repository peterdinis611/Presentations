# Prezentace — kurz webového vývoje

| Soubor | Popis |
|--------|--------|
| `index.html` | HTML, CSS a JavaScript — základy |
| `index2.html` | React, TypeScript, styly, Redux |
| `index3.html` | Node.js, REST API, databáze, async a praxe API |
| `index4.html` | TypeScript — typy, třídy a ověření dat z API |
| `index5.html` | SQL a NoSQL — vztahy, pokročilé dotazy, Mongo, Redis |
| `index6.html` | NestJS a SQL — TypeORM, vrstvy, migrace |
| **`moje-todo-app/`** | Spustitelná Todo aplikace z lekce React |
| **`todo-api/`** | Spustitelné REST API z lekce Node.js |
| **`sql-lab/`** | SQL laboratoř — JOIN, vztahy, transakce |
| **`nosql-lab/`** | NoSQL laboratoř — MongoDB a Redis |
| **`nest-todo-api/`** | NestJS Todo API — TypeORM + SQLite |

## Prezentace

Otevři příslušný HTML soubor v prohlížeči. Navigace: šipky nebo mezerník. Téma: tlačítko ☀️ vlevo nahoře.

Doporučené pořadí: `index.html` → `index2.html` → `index3.html` → `index4.html` → `index5.html` → `index6.html`.

## Rychlý start — React Todo

```bash
cd moje-todo-app
npm install
npm run dev
```

→ [http://localhost:5173](http://localhost:5173)

Podrobnosti: [moje-todo-app/README.md](moje-todo-app/README.md)

## Rychlý start — Todo API

```bash
cd todo-api
npm install
npm start
```

→ [http://localhost:3000/todos](http://localhost:3000/todos)

Podrobnosti: [todo-api/README.md](todo-api/README.md)

## Rychlý start — SQL a NoSQL laboratoře

```bash
cd sql-lab && npm install && npm start
cd nosql-lab && npm install && npm start
npm run redis
```

Podrobnosti: [sql-lab/README.md](sql-lab/README.md), [nosql-lab/README.md](nosql-lab/README.md)

## Rychlý start — NestJS API

```bash
cd nest-todo-api
npm install
npm run start:dev
```

→ [http://localhost:3001/todos](http://localhost:3001/todos)

Podrobnosti: [nest-todo-api/README.md](nest-todo-api/README.md)
