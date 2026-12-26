# todo-api — REST API z přednášky

Express server + SQLite ke slajdům v `index3.html`.

## Požadavky

- [Node.js](https://nodejs.org/) **18+** (doporučeno 20 LTS)

## Spuštění

```bash
cd todo-api
npm install
npm start
```

→ [http://localhost:3000](http://localhost:3000)  
→ [http://localhost:3000/todos](http://localhost:3000/todos)

Soubor `todos.db` vznikne při prvním startu (ukázková data).

## Routy

| Metoda | URL | Význam |
|--------|-----|--------|
| GET | `/todos` | Seznam (`?hotovo=true` filtr) |
| GET | `/todos/:id` | Jeden úkol |
| POST | `/todos` | Vytvořit `{ "text": "…" }` |
| PUT | `/todos/:id` | Nahradit `{ "text": "…", "hotovo": true }` |
| PATCH | `/todos/:id` | Upravit část |
| DELETE | `/todos/:id` | Smazat (204) |

## Vyzkoušej v terminálu

```bash
curl http://localhost:3000/todos
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"text":"Koupit mléko"}'
curl -X PATCH http://localhost:3000/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"hotovo":true}'
curl -X DELETE http://localhost:3000/todos/2
```

SQL dotazy jsou parametrizované (`?`) — vstup z požadavku se neslepuje do řetězce.
