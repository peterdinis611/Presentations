/* Startovní projekty laboratoře — složky + soubory pro každou lekci */
(function (global) {
  const P = {};

  const LAB_HTML_404 = `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>404 — stránka nenalezena</title>
  <link rel="stylesheet" href="css/errors.css" />
</head>
<body class="err err-404">
  <main>
    <p class="err-code">404</p>
    <h1>Stránka nenalezena</h1>
    <p class="err-lead">Adresa neexistuje nebo byla přesunuta.</p>
    <p><a href="index.html">← Zpět na úvod</a></p>
  </main>
</body>
</html>
`;

  const LAB_HTML_500 = `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>500 — chyba serveru</title>
  <link rel="stylesheet" href="css/errors.css" />
</head>
<body class="err err-500">
  <main>
    <p class="err-code">500</p>
    <h1>Něco se pokazilo</h1>
    <p class="err-lead">Chyba na serveru — zkus to znovu později.</p>
    <p><a href="index.html">← Zpět na úvod</a></p>
  </main>
</body>
</html>
`;

  const LAB_CSS_ERRORS = `body.err {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  font-family: system-ui, sans-serif;
  background: #eef1f8;
  color: #0f172a;
}
.err main { text-align: center; padding: 24px; max-width: 28rem; }
.err-code { font-size: 4rem; font-weight: 800; margin: 0; line-height: 1; }
.err-404 .err-code { color: #1d4ed8; }
.err-500 .err-code { color: #c2410c; }
.err-lead { color: #64748b; }
.err a { color: #2563eb; }
`;

  const WEB_ERROR_FILES = {
    '404.html': LAB_HTML_404,
    '500.html': LAB_HTML_500,
    'css/errors.css': LAB_CSS_ERRORS,
  };

  P['html-karta'] = {
    title: 'HTML karta',
    lesson: 'index.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css', 'js'],
    files: Object.assign({}, WEB_ERROR_FILES, {
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <title>Moje karta</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <main class="karta">
    <h1>Ahoj, světe</h1>
    <p>Doplň sem krátký text o sobě.</p>
    <p class="err-links"><a href="404.html">Ukázka 404</a> · <a href="500.html">Ukázka 500</a></p>
  </main>
  <script src="js/app.js"></script>
</body>
</html>
`,
      'css/style.css': `body {
  font-family: Georgia, serif;
  background: #f4efe6;
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
}
.karta {
  background: white;
  padding: 28px 32px;
  border-radius: 16px;
  box-shadow: 0 12px 40px rgba(40, 24, 8, .12);
  max-width: 360px;
}
h1 { margin: 0 0 8px; }
.err-links { margin: 12px 0 0; font-size: 0.85rem; }
.err-links a { color: #2563eb; }
`,
      'js/app.js': `console.log('Karta je načtená');
`,
    }),
  };

  P['css-tlacitko'] = {
    title: 'CSS tlačítko',
    lesson: 'index.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css'],
    files: Object.assign({}, WEB_ERROR_FILES, {
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <title>Tlačítko</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <button class="btn">Klikni</button>
  <p class="err-links"><a href="404.html">404</a> · <a href="500.html">500</a></p>
</body>
</html>
`,
      'css/style.css': `body {
  min-height: 100vh;
  display: grid;
  place-items: center;
  gap: 12px;
  background: #0f172a;
  margin: 0;
}
.err-links { margin: 0; font-size: 0.85rem; }
.err-links a { color: #93c5fd; }
.btn {
  font-size: 18px;
  padding: 12px 22px;
  border: 0;
  border-radius: 10px;
  background: #2563eb;
  color: #fff;
  cursor: pointer;
  transition: transform 0.15s ease, filter 0.15s ease;
}
.btn:hover {
  filter: brightness(1.08);
  transform: translateY(-1px);
}
`,
    }),
  };

  P['js-pocitadlo'] = {
    title: 'JS počítadlo',
    lesson: 'index.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css', 'js'],
    files: Object.assign({}, WEB_ERROR_FILES, {
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <title>Počítadlo</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <section class="box">
    <p>Kliknutí: <strong id="stav">0</strong></p>
    <button id="plus" type="button">+1</button>
    <p class="err-links"><a href="404.html">404</a> · <a href="500.html">500</a></p>
  </section>
  <script src="js/app.js"></script>
</body>
</html>
`,
      'css/style.css': `body { font-family: sans-serif; display: grid; place-items: center; min-height: 100vh; margin: 0; background: #eef2ff; }
.box { background: white; padding: 24px 28px; border-radius: 14px; text-align: center; }
button { font-size: 18px; padding: 8px 16px; cursor: pointer; }
.err-links { margin: 12px 0 0; font-size: 0.85rem; }
.err-links a { color: #2563eb; }
`,
      'js/app.js': `const stav = document.getElementById('stav');
const plus = document.getElementById('plus');
let n = 0;

plus.addEventListener('click', () => {
  n += 1;
  stav.textContent = String(n);
});
`,
    }),
  };

  P['vizitka'] = {
    title: 'Vizitka — projekt',
    lesson: 'index.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css', 'js', 'img'],
    files: Object.assign({}, WEB_ERROR_FILES, {
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Vizitka</title>
  <link rel="stylesheet" href="css/styl.css" />
</head>
<body>
  <article class="vizitka">
    <h1>Jan Novák</h1>
    <p class="role">Začínající vývojář</p>
    <p>HTML, CSS a JavaScript v jednom malém projektu.</p>
    <button id="kontakt" type="button">Kontakt</button>
    <p id="email" hidden>jan@example.cz</p>
    <p class="err-links"><a href="404.html">404</a> · <a href="500.html">500</a></p>
  </article>
  <script src="js/script.js"></script>
</body>
</html>
`,
      'css/styl.css': `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #111827;
  color: #e5e7eb;
  font-family: Georgia, serif;
}
.vizitka {
  width: min(420px, 90vw);
  background: #1f2937;
  padding: 32px;
  border-radius: 18px;
}
.role { color: #93c5fd; }
button {
  background: #2563eb;
  color: white;
  border: 0;
  padding: 10px 16px;
  border-radius: 8px;
  cursor: pointer;
}
.err-links { margin-top: 16px; font-size: 0.85rem; }
.err-links a { color: #93c5fd; }
@media (max-width: 480px) {
  .vizitka { padding: 20px; }
}
`,
      'js/script.js': `document.getElementById('kontakt').addEventListener('click', () => {
  document.getElementById('email').hidden = false;
});
`,
      'img/README.txt': 'Sem můžeš později přidat fotku. Teď stačí textová vizitka.\n',
    }),
  };

  const REACT_TSCONFIG = `{
  "compilerOptions": {
    "target": "ES2020",
    "jsx": "react",
    "module": "ESNext",
    "moduleResolution": "node",
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true,
    "isolatedModules": true
  },
  "include": ["src"]
}
`;

  P['react-komponenta'] = {
    title: 'React komponenta',
    lesson: 'index2.html',
    runtime: 'react',
    entry: 'src/main.tsx',
    preview: true,
    folders: ['src', 'src/components'],
    files: {
      'tsconfig.json': REACT_TSCONFIG,
      '404.html': LAB_HTML_404,
      '500.html': LAB_HTML_500,
      'css/errors.css': LAB_CSS_ERRORS,
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <title>React lab</title>
  <link rel="stylesheet" href="src/index.css" />
</head>
<body>
  <div id="root"></div>
  <script type="module" src="src/main.tsx"></script>
</body>
</html>
`,
      'src/index.css': `body { margin: 0; font-family: sans-serif; background: #0b1220; color: #e5e7eb; }
#root { padding: 24px; }
`,
      'src/main.tsx': `import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
`,
      'src/App.tsx': `import { Pozdrav } from './components/Pozdrav';

export default function App() {
  return (
    <main>
      <h1>Moje první komponenta</h1>
      <Pozdrav jmeno="Anna" />
    </main>
  );
}
`,
      'src/components/Pozdrav.tsx': `type Props = { jmeno: string };

export function Pozdrav({ jmeno }: Props) {
  return <p>Ahoj, {jmeno}!</p>;
}
`,
    },
  };

  P['react-stav'] = {
    title: 'React useState',
    lesson: 'index2.html',
    runtime: 'react',
    entry: 'src/main.tsx',
    preview: true,
    folders: ['src'],
    files: {
      'tsconfig.json': REACT_TSCONFIG,
      '404.html': LAB_HTML_404,
      '500.html': LAB_HTML_500,
      'css/errors.css': LAB_CSS_ERRORS,
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head><meta charset="UTF-8" /><title>Stav</title></head>
<body>
  <div id="root"></div>
  <script type="module" src="src/main.tsx"></script>
</body>
</html>
`,
      'src/index.css': `body { font-family: sans-serif; padding: 24px; }
`,
      'src/main.tsx': `import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
`,
      'src/App.tsx': `import { useState } from 'react';

export default function App() {
  const [text, setText] = useState('');
  return (
    <main>
      <h1>Kontrolovaný input</h1>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <p>Napsáno: {text || '—'}</p>
    </main>
  );
}
`,
    },
  };

  P['react-todo'] = {
    title: 'React Todo + Redux styl',
    lesson: 'index2.html',
    runtime: 'react',
    entry: 'src/main.tsx',
    preview: true,
    folders: ['src', 'src/components', 'src/features'],
    files: {
      'tsconfig.json': REACT_TSCONFIG,
      '404.html': LAB_HTML_404,
      '500.html': LAB_HTML_500,
      'css/errors.css': LAB_CSS_ERRORS,
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <title>Todo lab</title>
  <link rel="stylesheet" href="src/index.css" />
</head>
<body>
  <div id="root"></div>
  <script type="module" src="src/main.tsx"></script>
</body>
</html>
`,
      'src/index.css': `body { margin: 0; font-family: sans-serif; background: #f8fafc; }
.app { max-width: 420px; margin: 32px auto; background: white; padding: 20px; border-radius: 12px; }
li.hotovo { text-decoration: line-through; color: #64748b; }
form { display: flex; gap: 8px; }
input { flex: 1; }
`,
      'src/main.tsx': `import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
`,
      'src/App.tsx': `import { useState } from 'react';
import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';

export type Todo = { id: number; text: string; hotovo: boolean };

export default function App() {
  const [ukoly, setUkoly] = useState<Todo[]>([
    { id: 1, text: 'Naučit komponenty', hotovo: true },
    { id: 2, text: 'Napsat useState', hotovo: false },
  ]);

  function pridej(text: string) {
    setUkoly((s) => s.concat({ id: Date.now(), text, hotovo: false }));
  }
  function prepni(id: number) {
    setUkoly((s) => s.map((u) => u.id === id ? { ...u, hotovo: !u.hotovo } : u));
  }

  return (
    <main className="app">
      <h1>Úkoly</h1>
      <TodoForm onAdd={pridej} />
      <TodoList ukoly={ukoly} onToggle={prepni} />
    </main>
  );
}
`,
      'src/components/TodoForm.tsx': `import { useState } from 'react';

export function TodoForm({ onAdd }: { onAdd: (text: string) => void }) {
  const [text, setText] = useState('');
  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      const t = text.trim();
      if (!t) return;
      onAdd(t);
      setText('');
    }}>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Nový úkol" />
      <button type="submit">Přidat</button>
    </form>
  );
}
`,
      'src/components/TodoList.tsx': `import type { Todo } from '../App';

export function TodoList({ ukoly, onToggle }: { ukoly: Todo[]; onToggle: (id: number) => void }) {
  return (
    <ul>
      {ukoly.map((u) => (
        <li key={u.id} className={u.hotovo ? 'hotovo' : ''} onClick={() => onToggle(u.id)}>
          {u.hotovo ? '✅' : '⬜'} {u.text}
        </li>
      ))}
    </ul>
  );
}
`,
    },
  };

  P['node-hello'] = {
    title: 'Node hello.js',
    lesson: 'index3.html',
    runtime: 'node',
    entry: 'hello.js',
    preview: false,
    folders: ['src'],
    files: {
      'hello.js': `const jmeno = process.argv[2] || 'světe';
console.log('Ahoj, ' + jmeno + '!');
console.log('Běžím v Node, ne v prohlížeči.');
`,
      'src/README.txt': 'Hlavní skript je hello.js v kořeni. Sem můžeš přidat další moduly.\n',
    },
  };

  P['node-express'] = {
    title: 'Express Todo API',
    lesson: 'index3.html',
    runtime: 'express',
    entry: 'server.js',
    preview: false,
    server: true,
    folders: ['routes', 'data'],
    files: {
      'package.json': `{
  "name": "lab-todo-api",
  "private": true,
  "main": "server.js"
}
`,
      'server.js': `const express = require('express');
const todosRouter = require('./routes/todos');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.get('/', (req, res) => {
  res.json({
    zprava: 'Lab API běží',
    routy: ['GET /todos', 'GET /todos/:id', 'POST /todos', 'GET /demo/500'],
  });
});
app.use('/todos', todosRouter);

app.get('/demo/500', (req, res, next) => {
  next(new Error('Ukázka interní chyby'));
});

app.use((req, res) => {
  res.status(404).json({ chyba: 'Nenalezeno' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ chyba: 'Interní chyba' });
});

app.listen(PORT, () => {
  console.log('Běží na portu ' + PORT);
});
`,
      'routes/todos.js': `const router = require('express').Router();

let todos = [
  { id: 1, text: 'Naučit Express', hotovo: false },
  { id: 2, text: 'Vrátit JSON', hotovo: true },
];

router.get('/', (req, res) => {
  res.json(todos);
});

router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ chyba: 'id musí být číslo' });
  }
  const todo = todos.find((t) => t.id === id);
  if (!todo) return res.status(404).json({ chyba: 'Nenalezeno' });
  res.json(todo);
});

router.post('/', (req, res) => {
  const text = String(req.body?.text || '').trim();
  if (!text) return res.status(400).json({ chyba: 'Pole text je povinné' });
  const todo = { id: Date.now(), text, hotovo: false };
  todos.push(todo);
  res.status(201).json(todo);
});

module.exports = router;
`,
      'data/README.txt': 'Později sem můžeš dát SQLite soubor. Teď data žijí v paměti.\n',
    },
  };

  P['node-sqlite'] = {
    title: 'Express + SQLite',
    lesson: 'index3.html',
    runtime: 'express',
    entry: 'server.js',
    preview: false,
    server: true,
    folders: ['db'],
    files: {
      'db/schema.sql': `CREATE TABLE IF NOT EXISTS todos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  text TEXT NOT NULL,
  hotovo INTEGER NOT NULL DEFAULT 0
);
INSERT INTO todos (text, hotovo) VALUES ('Naučit SQL', 0);
INSERT INTO todos (text, hotovo) VALUES ('Napsat API', 1);
`,
      'db.js': `const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');

const db = new Database(path.join(__dirname, 'db', 'todos.db'));
db.exec(fs.readFileSync(path.join(__dirname, 'db', 'schema.sql'), 'utf8'));

function toTodo(row) {
  return { id: row.id, text: row.text, hotovo: Boolean(row.hotovo) };
}

module.exports = { db, toTodo };
`,
      'server.js': `const express = require('express');
const { db, toTodo } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    zprava: 'SQLite API běží',
    routy: ['GET /todos', 'GET /todos/:id', 'POST /todos', 'GET /demo/500'],
  });
});

app.get('/todos', (req, res) => {
  const rows = db.prepare('SELECT id, text, hotovo FROM todos ORDER BY id').all();
  res.json(rows.map(toTodo));
});

app.get('/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ chyba: 'id musí být číslo' });
  }
  const row = db.prepare('SELECT id, text, hotovo FROM todos WHERE id = ?').get(id);
  if (!row) return res.status(404).json({ chyba: 'Nenalezeno' });
  res.json(toTodo(row));
});

app.post('/todos', (req, res) => {
  const text = String(req.body?.text || '').trim();
  if (!text) return res.status(400).json({ chyba: 'Pole text je povinné' });
  const info = db.prepare('INSERT INTO todos (text) VALUES (?)').run(text);
  const row = db.prepare('SELECT id, text, hotovo FROM todos WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json(toTodo(row));
});

app.get('/demo/500', (req, res, next) => {
  next(new Error('Ukázka interní chyby'));
});

app.use((req, res) => {
  res.status(404).json({ chyba: 'Nenalezeno' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ chyba: 'Interní chyba' });
});

app.listen(PORT, () => console.log('SQLite API na portu ' + PORT));
`,
    },
  };

  P['ts-typy'] = {
    title: 'TypeScript typy',
    lesson: 'index4.html',
    runtime: 'ts',
    entry: 'src/index.ts',
    preview: false,
    folders: ['src'],
    files: {
      'tsconfig.json': `{
  "compilerOptions": {
    "target": "ES2021",
    "module": "commonjs",
    "strict": true,
    "outDir": "dist",
    "rootDir": "src"
  },
  "include": ["src"]
}
`,
      'src/typy.ts': `export type Todo = {
  id: number;
  text: string;
  hotovo: boolean;
};

export function popis(todo: Todo): string {
  return (todo.hotovo ? '✅ ' : '⬜ ') + todo.text;
}
`,
      'src/index.ts': `import { popis, type Todo } from './typy';

const ukoly: Todo[] = [
  { id: 1, text: 'Doplnit typy', hotovo: false },
  { id: 2, text: 'Spustit TypeScript', hotovo: true },
];

ukoly.forEach((ukol) => console.log(popis(ukol)));
`,
    },
  };

  P['ts-guard'] = {
    title: 'Type guard',
    lesson: 'index4.html',
    runtime: 'ts',
    entry: 'src/index.ts',
    preview: false,
    folders: ['src'],
    files: {
      'tsconfig.json': `{
  "compilerOptions": {
    "target": "ES2021",
    "module": "commonjs",
    "strict": true,
    "skipLibCheck": true,
    "outDir": "dist",
    "rootDir": "src"
  },
  "include": ["src"]
}
`,
      'src/index.ts': `type Todo = { id: number; text: string; hotovo: boolean };

function jeTodo(v: unknown): v is Todo {
  if (!v || typeof v !== 'object') return false;
  const o = v as Record<string, unknown>;
  return typeof o.id === 'number'
    && typeof o.text === 'string'
    && typeof o.hotovo === 'boolean';
}

const vstup: unknown = { id: 1, text: 'Ověřit JSON', hotovo: false };

if (jeTodo(vstup)) {
  console.log('OK', vstup.text);
} else {
  console.log('Neplatná data');
}
`,
    },
  };

  P['sql-select'] = {
    title: 'SQL SELECT a filtr',
    lesson: 'index5.html',
    runtime: 'sql',
    entry: 'queries/01-select.sql',
    preview: true,
    folders: ['db', 'queries'],
    files: {
      'db/schema.sql': `CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  jmeno TEXT NOT NULL
);
CREATE TABLE todos (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL,
  text TEXT NOT NULL,
  hotovo INTEGER NOT NULL DEFAULT 0,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
`,
      'db/seed.sql': `INSERT INTO users (id, jmeno) VALUES (1, 'Anna'), (2, 'Petr'), (3, 'Eva');
INSERT INTO todos (id, user_id, text, hotovo) VALUES
  (1, 1, 'Nakoupit', 0),
  (2, 1, 'Naučit JOIN', 1),
  (3, 2, 'Napsat API', 0);
`,
      'queries/01-select.sql': `-- Úkol: vypiš text a hotovo všech úkolů, seřaď podle id
SELECT id, text, hotovo
FROM todos
ORDER BY id;
`,
      'queries/02-join.sql': `SELECT todos.id, todos.text, users.jmeno
FROM todos
INNER JOIN users ON users.id = todos.user_id
ORDER BY todos.id;
`,
    },
  };

  P['sql-join'] = {
    title: 'SQL JOIN laboratoř',
    lesson: 'index5.html',
    runtime: 'sql',
    entry: 'queries/join.sql',
    preview: true,
    folders: ['db', 'queries'],
    files: {
      'db/schema.sql': `CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  jmeno TEXT NOT NULL
);
CREATE TABLE todos (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL,
  text TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
`,
      'db/seed.sql': `INSERT INTO users (id, jmeno) VALUES (1, 'Anna'), (2, 'Petr'), (3, 'Eva');
INSERT INTO todos (id, user_id, text) VALUES
  (1, 1, 'Nakoupit'),
  (2, 1, 'Naučit JOIN'),
  (3, 2, 'Napsat API');
`,
      'queries/join.sql': `-- Eva nemá úkol. INNER JOIN ji vynechá, LEFT JOIN ji nechá.
SELECT users.jmeno, todos.text
FROM users
LEFT JOIN todos ON todos.user_id = users.id
ORDER BY users.id;
`,
      'queries/like.sql': `SELECT id, text
FROM todos
WHERE text LIKE '%API%';
`,
    },
  };

  P['sql-node'] = {
    title: 'SQL z Node.js',
    lesson: 'index5.html',
    runtime: 'node',
    entry: 'index.js',
    preview: false,
    folders: ['db'],
    files: {
      'db/schema.sql': `CREATE TABLE todos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  text TEXT NOT NULL,
  hotovo INTEGER NOT NULL DEFAULT 0
);
INSERT INTO todos (text, hotovo) VALUES ('LIKE v SQL', 0), ('JOIN tabulek', 1);
`,
      'index.js': `const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');

const db = new Database(':memory:');
db.exec(fs.readFileSync(path.join(__dirname, 'db', 'schema.sql'), 'utf8'));

const hotovo = db.prepare('SELECT id, text FROM todos WHERE hotovo = ?').all(1);
console.log(JSON.stringify(hotovo, null, 2));
`,
    },
  };

  P['nest-hello'] = {
    title: 'NestJS první controller',
    lesson: 'index6.html',
    runtime: 'nest',
    entry: 'src/main.ts',
    preview: false,
    server: true,
    folders: ['src', 'src/todos', 'src/todos/dto'],
    files: {
      'package.json': `{
  "name": "lab-nest",
  "private": true
}
`,
      'tsconfig.json': `{
  "compilerOptions": {
    "module": "commonjs",
    "target": "ES2021",
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "esModuleInterop": true,
    "outDir": "dist",
    "rootDir": "src",
    "strict": false,
    "skipLibCheck": true
  },
  "include": ["src"]
}
`,
      'src/main.ts': `import 'reflect-metadata';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AllExceptionsFilter } from './all-exceptions.filter';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.useGlobalFilters(new AllExceptionsFilter());
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  const port = Number(process.env.PORT || 3001);
  await app.listen(port);
  console.log('Nest běží na portu ' + port);
}

bootstrap();
`,
      'src/all-exceptions.filter.ts': `import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse();

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      if (status === HttpStatus.NOT_FOUND) {
        res.status(404).json({ chyba: 'Nenalezeno' });
        return;
      }
      const body = exception.getResponse();
      res.status(status).json(typeof body === 'string' ? { chyba: body } : body);
      return;
    }

    console.error(exception);
    res.status(500).json({ chyba: 'Interní chyba' });
  }
}
`,
      'src/app.controller.ts': `import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  root() {
    return {
      zprava: 'Nest API běží',
      routy: ['GET /todos', 'GET /todos/:id', 'POST /todos', 'GET /demo/500'],
    };
  }

  @Get('demo/500')
  demo500() {
    throw new Error('Ukázka interní chyby');
  }
}
`,
      'src/app.module.ts': `import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { Todo } from './todos/todo.entity';
import { TodosModule } from './todos/todos.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'todos.db',
      entities: [Todo],
      synchronize: true,
    }),
    TodosModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
`,
      'src/todos/todo.entity.ts': `import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('todos')
export class Todo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  text: string;

  @Column({ default: false })
  hotovo: boolean;
}
`,
      'src/todos/dto/create-todo.dto.ts': `import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateTodoDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  text: string;
}
`,
      'src/todos/dto/update-todo.dto.ts': `import { IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateTodoDto {
  @IsOptional()
  @IsString()
  @MaxLength(200)
  text?: string;

  @IsOptional()
  @IsBoolean()
  hotovo?: boolean;
}
`,
      'src/todos/todos.service.ts': `import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo } from './todo.entity';

@Injectable()
export class TodosService implements OnModuleInit {
  constructor(@InjectRepository(Todo) private readonly todos: Repository<Todo>) {}

  async onModuleInit() {
    const count = await this.todos.count();
    if (count === 0) {
      await this.todos.save([
        this.todos.create({ text: 'Naučit NestJS', hotovo: false }),
        this.todos.create({ text: 'Uložit do SQLite', hotovo: true }),
      ]);
    }
  }

  findAll() {
    return this.todos.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number) {
    const todo = await this.todos.findOne({ where: { id } });
    if (!todo) throw new NotFoundException('Nenalezeno');
    return todo;
  }

  create(dto: CreateTodoDto) {
    return this.todos.save(this.todos.create({ text: dto.text.trim(), hotovo: false }));
  }

  async update(id: number, dto: UpdateTodoDto) {
    const todo = await this.findOne(id);
    if (dto.text !== undefined) todo.text = dto.text.trim();
    if (dto.hotovo !== undefined) todo.hotovo = dto.hotovo;
    return this.todos.save(todo);
  }

  async remove(id: number) {
    const todo = await this.findOne(id);
    await this.todos.remove(todo);
  }
}
`,
      'src/todos/todos.controller.ts': `import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { TodosService } from './todos.service';

@Controller('todos')
export class TodosController {
  constructor(private readonly todos: TodosService) {}

  @Get()
  findAll() {
    return this.todos.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.todos.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateTodoDto) {
    return this.todos.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTodoDto) {
    return this.todos.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.todos.remove(id);
  }
}
`,
      'src/todos/todos.module.ts': `import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Todo } from './todo.entity';
import { TodosController } from './todos.controller';
import { TodosService } from './todos.service';

@Module({
  imports: [TypeOrmModule.forFeature([Todo])],
  controllers: [TodosController],
  providers: [TodosService],
})
export class TodosModule {}
`,
    },
  };

  P['nest-dto'] = {
    title: 'Nest DTO a validace',
    lesson: 'index6.html',
    runtime: 'nest',
    entry: 'src/main.ts',
    preview: false,
    server: true,
    folders: P['nest-hello'].folders.slice(),
    files: Object.assign({}, P['nest-hello'].files, {
      'src/todos/dto/create-todo.dto.ts': `import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateTodoDto {
  // Úkol: text musí být neprázdný řetězec, max 200 znaků
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  text: string;
}
`,
    }),
  };

  P['docker-image'] = {
    title: 'Dockerfile pro Node API',
    lesson: 'index7.html',
    runtime: 'node',
    entry: 'check.js',
    preview: false,
    folders: ['app'],
    files: {
      'README.txt': `Doplň Dockerfile a .dockerignore.
Kontrola běží přes check.js — nic v Dockeru instalovat nemusíš.
`,
      'Dockerfile': `# Úkol: napiš recept pro Node 20.
# Nápověda je v README.txt a na slidu Dockerfile.
`,
      '.dockerignore': `# Úkol: node_modules a .env
`,
      'package.json': `{
  "name": "lab-docker-api",
  "private": true
}
`,
      'package-lock.json': `{
  "name": "lab-docker-api",
  "lockfileVersion": 3
}
`,
      'app/server.js': `const http = require('http');
const port = Number(process.env.PORT || 3000);
http.createServer((req, res) => {
  const path = req.url?.split('?')[0] || '/';
  if (path === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true }));
    return;
  }
  if (path === '/demo/500') {
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ chyba: 'Interní chyba' }));
    return;
  }
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ chyba: 'Nenalezeno' }));
}).listen(port, () => console.log('Demo API na portu ' + port));
`,
      'check.js': `const fs = require('fs');

function read(file) {
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
}

function uncomment(text) {
  return text.split(/\\n/).map((line) => line.replace(/#.*/, '')).join('\\n');
}

const docker = uncomment(read('Dockerfile'));
const ignore = uncomment(read('.dockerignore'));
const need = [
  ['FROM node:20', /FROM\\s+node:20/i],
  ['WORKDIR', /WORKDIR\\s+\\/app/],
  ['COPY package.json', /COPY\\s+package\\.json/],
  ['RUN npm ci', /RUN\\s+npm ci/],
  ['COPY . .', /COPY\\s+\\.\\s+\\./],
  ['EXPOSE 3000', /EXPOSE\\s+3000/],
  ['CMD node', /CMD\\s+\\[\\s*"node"/],
];

let ok = true;
for (const [label, re] of need) {
  const hit = re.test(docker);
  console.log((hit ? 'OK  ' : 'CHYBA') + ' Dockerfile: ' + label);
  if (!hit) ok = false;
}

const copyAt = docker.search(/COPY\\s+package\\.json/);
const runAt = docker.search(/RUN\\s+npm ci/);
const copyAll = docker.search(/COPY\\s+\\.\\s+\\./);
if (copyAt === -1 || runAt === -1 || copyAll === -1 || !(copyAt < runAt && runAt < copyAll)) {
  console.log('CHYBA pořadí: nejdřív package.json, potom npm ci, až potom COPY . .');
  ok = false;
} else {
  console.log('OK  pořadí vrstev kvůli cache');
}

if (!/node_modules/.test(ignore) || !/\\.env/.test(ignore)) {
  console.log('CHYBA .dockerignore musí obsahovat node_modules i .env');
  ok = false;
} else {
  console.log('OK  .dockerignore');
}

if (!ok) {
  console.error('Doplň Dockerfile a .dockerignore podle zadání.');
  process.exit(1);
}
console.log('Dockerfile je připravený ke skutečnému docker build.');
`,
    },
  };

  P['docker-compose'] = {
    title: 'Compose API + DB',
    lesson: 'index7.html',
    runtime: 'node',
    entry: 'check.js',
    preview: false,
    folders: ['compose'],
    files: {
      'README.txt': `Doplň compose/docker-compose.yml.
Služby api a db, volume, depends_on, host db místo localhost.
`,
      'compose/docker-compose.yml': `# Úkol: services.api a services.db
services:
  api:
    build: .
`,
      'check.js': `const fs = require('fs');
const yaml = fs.readFileSync('compose/docker-compose.yml', 'utf8');
const checks = [
  ['služba api', /\\bapi\\s*:/],
  ['služba db', /\\bdb\\s*:/],
  ['ports', /ports\\s*:/],
  ['volumes', /volumes\\s*:/],
  ['depends_on', /depends_on\\s*:/],
  ['host db', /DB_HOST\\s*[:=]\\s*['"]?db['"]?|@db[:/]|host:\\s*db/],
];
let ok = true;
for (const [label, re] of checks) {
  const hit = re.test(yaml);
  console.log((hit ? 'OK  ' : 'CHYBA') + ' ' + label);
  if (!hit) ok = false;
}
if (/localhost/.test(yaml) && !/DB_HOST/.test(yaml)) {
  console.log('CHYBA API nesmí hledat databázi na localhost uvnitř Compose');
  ok = false;
}
if (!ok) {
  console.error('Uprav compose/docker-compose.yml podle zadání.');
  process.exit(1);
}
console.log('Compose soubor má API, databázi i volume.');
`,
    },
  };

  P['ci-workflow'] = {
    title: 'GitHub Actions CI',
    lesson: 'index7.html',
    runtime: 'node',
    entry: 'check.js',
    preview: false,
    folders: ['.github', '.github/workflows'],
    files: {
      'README.txt': `Doplň .github/workflows/ci.yml
Potřeba: push, pull_request, Node 20, npm ci, npm test.
`,
      'package.json': `{
  "name": "lab-ci",
  "private": true,
  "scripts": { "test": "node -e \\"console.log('test ok')\\"" }
}
`,
      '.github/workflows/ci.yml': `# Úkol: CI workflow
name: CI
`,
      'check.js': `const fs = require('fs');
const yml = fs.readFileSync('.github/workflows/ci.yml', 'utf8');
const checks = [
  ['on.push', /push\\s*:/],
  ['on.pull_request', /pull_request\\s*:/],
  ['node 20', /node-version:\\s*['"]?20/],
  ['npm ci', /npm ci/],
  ['npm test', /npm test/],
  ['checkout', /actions\\/checkout@/],
];
let ok = true;
for (const [label, re] of checks) {
  const hit = re.test(yml);
  console.log((hit ? 'OK  ' : 'CHYBA') + ' ' + label);
  if (!hit) ok = false;
}
if (!ok) {
  console.error('Doplň .github/workflows/ci.yml podle zadání.');
  process.exit(1);
}
console.log('Workflow umí spustit testy po pushi i v pull requestu.');
`,
    },
  };

  P['nginx-proxy'] = {
    title: 'nginx před API',
    lesson: 'index7.html',
    runtime: 'node',
    entry: 'check.js',
    preview: false,
    folders: ['nginx'],
    files: {
      'README.txt': `Doplň nginx/default.conf.
Potřeba: listen 80, proxy_pass http://api:3000, proxy_set_header Host.
localhost uvnitř nginx kontejneru není API.
`,
      'nginx/default.conf': `# Úkol: reverse proxy na službu api
`,
      'check.js': `const fs = require('fs');

function uncomment(text) {
  return text.split(/\\n/).map((line) => line.replace(/#.*/, '')).join('\\n');
}

const conf = uncomment(fs.existsSync('nginx/default.conf') ? fs.readFileSync('nginx/default.conf', 'utf8') : '');
const checks = [
  ['listen 80', /listen\\s+80\\b/],
  ['proxy_pass api:3000', /proxy_pass\\s+http:\\/\\/api:3000/],
  ['Host hlavička', /proxy_set_header\\s+Host\\s+\\$host/],
];
let ok = true;
for (const [label, re] of checks) {
  const hit = re.test(conf);
  console.log((hit ? 'OK  ' : 'CHYBA') + ' ' + label);
  if (!hit) ok = false;
}
if (/proxy_pass\\s+http:\\/\\/localhost:3000/.test(conf) || /proxy_pass\\s+http:\\/\\/127\\.0\\.0\\.1:3000/.test(conf)) {
  console.log('CHYBA proxy_pass nesmí mířit na localhost — v Compose je host api');
  ok = false;
}
if (!ok) {
  console.error('Uprav nginx/default.conf podle zadání.');
  process.exit(1);
}
console.log('nginx umí poslat požadavek na službu api.');
`,
    },
  };

  P['cloud-target'] = {
    title: 'Cílový cloud AWS / Azure',
    lesson: 'index7.html',
    runtime: 'node',
    entry: 'check.js',
    preview: false,
    folders: ['deploy'],
    files: {
      'README.txt': `Doplň deploy/cloud.yml.
provider: aws nebo azure, region, image, health: /health.
Heslo ani secret do souboru nepiš.
`,
      'deploy/cloud.yml': `# Úkol: provider, region, image, health
`,
      'check.js': `const fs = require('fs');
const yml = fs.existsSync('deploy/cloud.yml') ? fs.readFileSync('deploy/cloud.yml', 'utf8') : '';
const checks = [
  ['provider aws|azure', /provider:\\s*['"]?(aws|azure)\\b/],
  ['region', /region:\\s*\\S+/],
  ['image', /image:\\s*\\S+/],
  ['health /health', /health:\\s*['"]?\\/health\\b/],
];
let ok = true;
for (const [label, re] of checks) {
  const hit = re.test(yml);
  console.log((hit ? 'OK  ' : 'CHYBA') + ' ' + label);
  if (!hit) ok = false;
}
if (/password|secret|heslo/i.test(yml)) {
  console.log('CHYBA tajemství do deploy/cloud.yml nepatří');
  ok = false;
}
if (!ok) {
  console.error('Uprav deploy/cloud.yml podle zadání.');
  process.exit(1);
}
console.log('Cíl nasazení je popsaný bez hesla v gitu.');
`,
    },
  };

  P['aws-iam'] = {
    title: 'Úzká IAM policy',
    lesson: 'index8.html',
    runtime: 'node',
    entry: 'check.js',
    preview: false,
    folders: ['iam'],
    files: {
      'README.txt': `Doplň iam/deploy-policy.json.
Povol ecr:PutImage a secretsmanager:GetSecretValue.
Action * ani AdministratorAccess nepatří do cvičné policy.
`,
      'iam/deploy-policy.json': `{
  "Version": "2012-10-17",
  "Statement": []
}
`,
      'check.js': `const fs = require('fs');
let policy;
try {
  policy = JSON.parse(fs.readFileSync('iam/deploy-policy.json', 'utf8'));
} catch (err) {
  console.error('CHYBA iam/deploy-policy.json není platný JSON');
  process.exit(1);
}
const text = JSON.stringify(policy);
let ok = true;
function need(label, hit) {
  console.log((hit ? 'OK  ' : 'CHYBA') + ' ' + label);
  if (!hit) ok = false;
}
need('Version 2012-10-17', policy.Version === '2012-10-17');
need('Statement je pole', Array.isArray(policy.Statement) && policy.Statement.length > 0);
need('Effect Allow', /"Effect":"Allow"/.test(text));
need('ecr:PutImage', /ecr:PutImage/.test(text));
need('secretsmanager:GetSecretValue', /secretsmanager:GetSecretValue/.test(text));
if (/AdministratorAccess|"Action":"\\*"/.test(text) || /"Action":\\s*"\\*"/.test(JSON.stringify(policy, null, 2))) {
  console.log('CHYBA policy je příliš široká');
  ok = false;
} else {
  console.log('OK  policy není AdministratorAccess ani Action *');
}
if (/AKIA[0-9A-Z]{16}/.test(text)) {
  console.log('CHYBA access key do policy nepatří');
  ok = false;
}
if (!ok) {
  console.error('Uprav iam/deploy-policy.json podle zadání.');
  process.exit(1);
}
console.log('IAM policy umí nahrát image a přečíst secret.');
`,
    },
  };

  P['aws-ecr'] = {
    title: 'Image do ECR',
    lesson: 'index8.html',
    runtime: 'node',
    entry: 'check.js',
    preview: false,
    folders: ['deploy'],
    files: {
      'README.txt': `Doplň deploy/ecr.yml.
region: eu-central-1, repository, tag verze.
Access key do souboru nepiš.
`,
      'deploy/ecr.yml': `# Úkol: region, repository, tag
`,
      'check.js': `const fs = require('fs');
const yml = fs.existsSync('deploy/ecr.yml') ? fs.readFileSync('deploy/ecr.yml', 'utf8') : '';
const checks = [
  ['region eu-central-1', /region:\\s*eu-central-1\\b/],
  ['repository', /repository:\\s*\\S+/],
  ['tag verze', /tag:\\s*['"]?\\d+\\.\\d+/],
];
let ok = true;
for (const [label, re] of checks) {
  const hit = re.test(yml);
  console.log((hit ? 'OK  ' : 'CHYBA') + ' ' + label);
  if (!hit) ok = false;
}
if (/AKIA|aws_secret_access_key|password/i.test(yml)) {
  console.log('CHYBA tajemství do deploy/ecr.yml nepatří');
  ok = false;
}
if (!ok) {
  console.error('Uprav deploy/ecr.yml podle zadání.');
  process.exit(1);
}
console.log('ECR cíl má region, repository i tag.');
`,
    },
  };

  P['aws-task'] = {
    title: 'Task služby na AWS',
    lesson: 'index8.html',
    runtime: 'node',
    entry: 'check.js',
    preview: false,
    folders: ['deploy'],
    files: {
      'README.txt': `Doplň deploy/task.yml.
image z ECR, container_port 3000, health /health.
Heslo do YAML nepiš.
`,
      'deploy/task.yml': `# Úkol: image, container_port, health
`,
      'check.js': `const fs = require('fs');
const yml = fs.existsSync('deploy/task.yml') ? fs.readFileSync('deploy/task.yml', 'utf8') : '';
const checks = [
  ['image z ECR', /image:\\s*\\S*dkr\\.ecr\\.[\\w-]+\\.amazonaws\\.com\\/\\S+/],
  ['container_port 3000', /container_port:\\s*3000\\b/],
  ['health /health', /health:\\s*['"]?\\/health\\b/],
];
let ok = true;
for (const [label, re] of checks) {
  const hit = re.test(yml);
  console.log((hit ? 'OK  ' : 'CHYBA') + ' ' + label);
  if (!hit) ok = false;
}
if (/password|secret_value|AKIA/i.test(yml)) {
  console.log('CHYBA tajemství do deploy/task.yml nepatří');
  ok = false;
}
if (!ok) {
  console.error('Uprav deploy/task.yml podle zadání.');
  process.exit(1);
}
console.log('Task má image z ECR, port 3000 a /health.');
`,
    },
  };

  P['aws-rds'] = {
    title: 'RDS bez veřejného hesla',
    lesson: 'index8.html',
    runtime: 'node',
    entry: 'check.js',
    preview: false,
    folders: ['deploy'],
    files: {
      'README.txt': `Doplň deploy/rds.yml.
engine postgres, secret_name, publicly_accessible false.
Hodnotu hesla nepiš.
`,
      'deploy/rds.yml': `# Úkol: engine, secret_name, publicly_accessible
`,
      'check.js': `const fs = require('fs');
const yml = fs.existsSync('deploy/rds.yml') ? fs.readFileSync('deploy/rds.yml', 'utf8') : '';
const checks = [
  ['engine postgres', /engine:\\s*postgres\\b/],
  ['secret_name', /secret_name:\\s*\\S+/],
  ['není veřejná', /publicly_accessible:\\s*false\\b/],
];
let ok = true;
for (const [label, re] of checks) {
  const hit = re.test(yml);
  console.log((hit ? 'OK  ' : 'CHYBA') + ' ' + label);
  if (!hit) ok = false;
}
if (/password\\s*:/i.test(yml) || /heslo\\s*:/i.test(yml)) {
  console.log('CHYBA hodnota hesla do deploy/rds.yml nepatří');
  ok = false;
}
if (!ok) {
  console.error('Uprav deploy/rds.yml podle zadání.');
  process.exit(1);
}
console.log('RDS je popsaná bez hesla v gitu.');
`,
    },
  };

  P['azure-group'] = {
    title: 'Azure resource group',
    lesson: 'index9.html',
    runtime: 'node',
    entry: 'check.js',
    preview: false,
    folders: ['deploy'],
    files: {
      'README.txt': `Doplň deploy/resource-group.yml.
name skupiny a location: westeurope.
`,
      'deploy/resource-group.yml': `# Úkol: name a location
`,
      'check.js': `const fs = require('fs');
const yml = fs.existsSync('deploy/resource-group.yml') ? fs.readFileSync('deploy/resource-group.yml', 'utf8') : '';
const checks = [
  ['name', /name:\\s*\\S+/],
  ['location westeurope', /location:\\s*westeurope\\b/],
];
let ok = true;
for (const [label, re] of checks) {
  const hit = re.test(yml);
  console.log((hit ? 'OK  ' : 'CHYBA') + ' ' + label);
  if (!hit) ok = false;
}
if (!ok) {
  console.error('Uprav deploy/resource-group.yml podle zadání.');
  process.exit(1);
}
console.log('Resource group má jméno a region westeurope.');
`,
    },
  };

  P['azure-acr'] = {
    title: 'Image do ACR',
    lesson: 'index9.html',
    runtime: 'node',
    entry: 'check.js',
    preview: false,
    folders: ['deploy'],
    files: {
      'README.txt': `Doplň deploy/acr.yml.
registry, repository, tag verze, login_server .azurecr.io.
`,
      'deploy/acr.yml': `# Úkol: registry, repository, tag, login_server
`,
      'check.js': `const fs = require('fs');
const yml = fs.existsSync('deploy/acr.yml') ? fs.readFileSync('deploy/acr.yml', 'utf8') : '';
const checks = [
  ['registry', /registry:\\s*\\S+/],
  ['repository', /repository:\\s*\\S+/],
  ['tag verze', /tag:\\s*['"]?\\d+\\.\\d+/],
  ['login_server', /login_server:\\s*\\S+\\.azurecr\\.io\\b/],
];
let ok = true;
for (const [label, re] of checks) {
  const hit = re.test(yml);
  console.log((hit ? 'OK  ' : 'CHYBA') + ' ' + label);
  if (!hit) ok = false;
}
if (/password|client_secret/i.test(yml)) {
  console.log('CHYBA tajemství do deploy/acr.yml nepatří');
  ok = false;
}
if (!ok) {
  console.error('Uprav deploy/acr.yml podle zadání.');
  process.exit(1);
}
console.log('ACR cíl má registry, tag i login server.');
`,
    },
  };

  P['azure-app'] = {
    title: 'Azure Container App',
    lesson: 'index9.html',
    runtime: 'node',
    entry: 'check.js',
    preview: false,
    folders: ['deploy'],
    files: {
      'README.txt': `Doplň deploy/container-app.yml.
image z ACR, target_port 3000, ingress external, health /health.
Heslo do YAML nepiš.
`,
      'deploy/container-app.yml': `# Úkol: image, target_port, ingress, health
`,
      'check.js': `const fs = require('fs');
const yml = fs.existsSync('deploy/container-app.yml') ? fs.readFileSync('deploy/container-app.yml', 'utf8') : '';
const checks = [
  ['image z ACR', /image:\\s*\\S+\\.azurecr\\.io\\/\\S+/],
  ['target_port 3000', /target_port:\\s*3000\\b/],
  ['ingress external', /ingress:\\s*external\\b/],
  ['health /health', /health:\\s*['"]?\\/health\\b/],
];
let ok = true;
for (const [label, re] of checks) {
  const hit = re.test(yml);
  console.log((hit ? 'OK  ' : 'CHYBA') + ' ' + label);
  if (!hit) ok = false;
}
if (/password|client_secret/i.test(yml)) {
  console.log('CHYBA tajemství do deploy/container-app.yml nepatří');
  ok = false;
}
if (!ok) {
  console.error('Uprav deploy/container-app.yml podle zadání.');
  process.exit(1);
}
console.log('Container App má image, port, ingress i /health.');
`,
    },
  };

  P['azure-vault'] = {
    title: 'Key Vault bez hesla v gitu',
    lesson: 'index9.html',
    runtime: 'node',
    entry: 'check.js',
    preview: false,
    folders: ['deploy'],
    files: {
      'README.txt': `Doplň deploy/keyvault.yml.
vault, secret, env: DB_PASSWORD.
Hodnotu hesla nepiš.
`,
      'deploy/keyvault.yml': `# Úkol: vault, secret, env
`,
      'check.js': `const fs = require('fs');
const yml = fs.existsSync('deploy/keyvault.yml') ? fs.readFileSync('deploy/keyvault.yml', 'utf8') : '';
const checks = [
  ['vault', /vault:\\s*\\S+/],
  ['secret', /secret:\\s*\\S+/],
  ['env DB_PASSWORD', /env:\\s*DB_PASSWORD\\b/],
];
let ok = true;
for (const [label, re] of checks) {
  const hit = re.test(yml);
  console.log((hit ? 'OK  ' : 'CHYBA') + ' ' + label);
  if (!hit) ok = false;
}
if (/password\\s*:/i.test(yml) || /hodnota\\s*:/i.test(yml) || /client_secret/i.test(yml)) {
  console.log('CHYBA hodnota hesla do deploy/keyvault.yml nepatří');
  ok = false;
}
if (!ok) {
  console.error('Uprav deploy/keyvault.yml podle zadání.');
  process.exit(1);
}
console.log('Key Vault je popsaný bez hesla v gitu.');
`,
    },
  };

  P['aws-alb'] = {
    title: 'ALB a health check',
    lesson: 'index8.html',
    runtime: 'node',
    entry: 'check.js',
    preview: false,
    folders: ['deploy'],
    files: {
      'README.txt': `Doplň deploy/alb.yml.
listener 443, target_port 3000, health /health.
Heslo do souboru nepiš.
`,
      'deploy/alb.yml': `# Úkol: listener, target_port, health
`,
      'check.js': `const fs = require('fs');
const yml = fs.existsSync('deploy/alb.yml') ? fs.readFileSync('deploy/alb.yml', 'utf8') : '';
const checks = [
  ['listener 443', /listener:\\s*443\\b/],
  ['target_port 3000', /target_port:\\s*3000\\b/],
  ['health /health', /health:\\s*['"]?\\/health\\b/],
];
let ok = true;
for (const [label, re] of checks) {
  const hit = re.test(yml);
  console.log((hit ? 'OK  ' : 'CHYBA') + ' ' + label);
  if (!hit) ok = false;
}
if (/password|AKIA|secret_value/i.test(yml)) {
  console.log('CHYBA tajemství do deploy/alb.yml nepatří');
  ok = false;
}
if (!ok) {
  console.error('Uprav deploy/alb.yml podle zadání.');
  process.exit(1);
}
console.log('ALB má HTTPS listener, port 3000 a /health.');
`,
    },
  };

  P['aws-pipeline'] = {
    title: 'Pipeline do ECR',
    lesson: 'index8.html',
    runtime: 'node',
    entry: 'check.js',
    preview: false,
    folders: ['deploy'],
    files: {
      'README.txt': `Doplň deploy/pipeline.yml.
on push, region eu-central-1, repository, tag_from git_sha.
Access key do YAML nepiš.
`,
      'deploy/pipeline.yml': `# Úkol: on, region, repository, tag_from
`,
      'check.js': `const fs = require('fs');
const yml = fs.existsSync('deploy/pipeline.yml') ? fs.readFileSync('deploy/pipeline.yml', 'utf8') : '';
const checks = [
  ['on push', /on:\\s*push\\b/],
  ['region eu-central-1', /region:\\s*eu-central-1\\b/],
  ['repository', /repository:\\s*\\S+/],
  ['tag z commitu', /tag_from:\\s*git_sha\\b/],
];
let ok = true;
for (const [label, re] of checks) {
  const hit = re.test(yml);
  console.log((hit ? 'OK  ' : 'CHYBA') + ' ' + label);
  if (!hit) ok = false;
}
if (/AKIA|aws_secret_access_key|password/i.test(yml)) {
  console.log('CHYBA access key do deploy/pipeline.yml nepatří');
  ok = false;
}
if (!ok) {
  console.error('Uprav deploy/pipeline.yml podle zadání.');
  process.exit(1);
}
console.log('Pipeline umí nahrát image do ECR bez klíče v gitu.');
`,
    },
  };

  P['azure-db'] = {
    title: 'Azure PostgreSQL',
    lesson: 'index9.html',
    runtime: 'node',
    entry: 'check.js',
    preview: false,
    folders: ['deploy'],
    files: {
      'README.txt': `Doplň deploy/database.yml.
engine postgres, server, public_network false, secret.
Hodnotu hesla nepiš.
`,
      'deploy/database.yml': `# Úkol: engine, server, public_network, secret
`,
      'check.js': `const fs = require('fs');
const yml = fs.existsSync('deploy/database.yml') ? fs.readFileSync('deploy/database.yml', 'utf8') : '';
const checks = [
  ['engine postgres', /engine:\\s*postgres\\b/],
  ['server', /server:\\s*\\S+/],
  ['není veřejná', /public_network:\\s*false\\b/],
  ['secret', /secret:\\s*\\S+/],
];
let ok = true;
for (const [label, re] of checks) {
  const hit = re.test(yml);
  console.log((hit ? 'OK  ' : 'CHYBA') + ' ' + label);
  if (!hit) ok = false;
}
if (/password\\s*:/i.test(yml) || /AccountKey=/i.test(yml)) {
  console.log('CHYBA hodnota hesla do deploy/database.yml nepatří');
  ok = false;
}
if (!ok) {
  console.error('Uprav deploy/database.yml podle zadání.');
  process.exit(1);
}
console.log('PostgreSQL je popsaná bez hesla v gitu.');
`,
    },
  };

  P['azure-scale'] = {
    title: 'Škála Container Apps',
    lesson: 'index9.html',
    runtime: 'node',
    entry: 'check.js',
    preview: false,
    folders: ['deploy'],
    files: {
      'README.txt': `Doplň deploy/scale.yml.
min_replicas, max_replicas aspoň 2, health /health.
Maximum nesmí být menší než minimum.
`,
      'deploy/scale.yml': `# Úkol: min_replicas, max_replicas, health
`,
      'check.js': `const fs = require('fs');
const yml = fs.existsSync('deploy/scale.yml') ? fs.readFileSync('deploy/scale.yml', 'utf8') : '';
const min = Number((yml.match(/min_replicas:\\s*(\\d+)/) || [])[1]);
const max = Number((yml.match(/max_replicas:\\s*(\\d+)/) || [])[1]);
let ok = true;
function need(label, hit) {
  console.log((hit ? 'OK  ' : 'CHYBA') + ' ' + label);
  if (!hit) ok = false;
}
need('min_replicas', Number.isFinite(min) && min >= 0);
need('max_replicas aspoň 2', Number.isFinite(max) && max >= 2);
need('max není menší než min', Number.isFinite(min) && Number.isFinite(max) && max >= min);
need('health /health', /health:\\s*['"]?\\/health\\b/.test(yml));
if (!ok) {
  console.error('Uprav deploy/scale.yml podle zadání.');
  process.exit(1);
}
console.log('Škála má minimum, maximum i /health.');
`,
    },
  };

  const CS_CONSOLE = `<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net10.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
    <Nullable>enable</Nullable>
  </PropertyGroup>
</Project>
`;

  const CS_WEB = `<Project Sdk="Microsoft.NET.Sdk.Web">
  <PropertyGroup>
    <TargetFramework>net10.0</TargetFramework>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
  </PropertyGroup>
</Project>
`;

  P['cs-hello'] = {
    title: 'C# ahoj',
    lesson: 'index10.html',
    runtime: 'dotnet',
    entry: 'Hello.csproj',
    preview: false,
    files: {
      'README.txt': `Doplň Program.cs.
Vypiš řádek: Ahoj z C#
Spustit zavolá dotnet run.
`,
      'Hello.csproj': CS_CONSOLE,
      'Program.cs': `// Úkol: místo tohoto řádku vypiš přesně: Ahoj z C#
Console.WriteLine("Doplň úkol v Program.cs");
`,
    },
  };

  P['cs-todo'] = {
    title: 'C# seznam úkolů',
    lesson: 'index10.html',
    runtime: 'dotnet',
    entry: 'TodoConsole.csproj',
    preview: false,
    folders: ['Models'],
    files: {
      'README.txt': `Doplň Models/Todo.cs a Program.cs.
record Todo s Id, Text, Done.
Do List přidej aspoň jeden úkol a vypiš jeho Text.
`,
      'TodoConsole.csproj': CS_CONSOLE,
      'Models/Todo.cs': `// Úkol: můžeš přidat vlastní vlastnosti
record Todo(int Id, string Text, bool Done);
`,
      'Program.cs': `var ukoly = new List<Todo> { new(1, "Doplň text prvního úkolu", false) };
// Úkol: přidej další úkol a vypiš text všech
Console.WriteLine(ukoly[0].Text);
`,
    },
  };

  P['aspnet-health'] = {
    title: 'ASP.NET /health',
    lesson: 'index10.html',
    runtime: 'aspnet',
    entry: 'HealthApi.csproj',
    preview: false,
    server: true,
    probe: '/health',
    files: {
      'README.txt': `Doplň Program.cs.
GET /health má vrátit JSON s ok.
Po startu laboratoř zavolá /health.
`,
      'HealthApi.csproj': CS_WEB,
      'Program.cs': `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/health", () => Results.Json(new { ok = true }));

app.MapGet("/demo/500", (HttpContext ctx) =>
{
    ctx.Response.StatusCode = StatusCodes.Status500InternalServerError;
    return Results.Json(new { chyba = "Interní chyba" });
});

app.MapFallback(_ => Results.Json(new { chyba = "Nenalezeno" }, statusCode: StatusCodes.Status404NotFound));

app.Run();
`,
    },
  };

  P['aspnet-todos'] = {
    title: 'ASP.NET /todos',
    lesson: 'index10.html',
    runtime: 'aspnet',
    entry: 'TodoApi.csproj',
    preview: false,
    server: true,
    probe: '/todos',
    folders: ['Models'],
    files: {
      'README.txt': `Doplň GET /todos a POST /todos.
Prázdný text vrať jako 400.
TodoStore už je připravené.
`,
      'TodoApi.csproj': CS_WEB,
      'Models/Todo.cs': `record Todo(int Id, string Text, bool Done);
record TodoCreate(string Text);

sealed class TodoStore
{
    private readonly List<Todo> _items = new();
    private int _next = 1;

    public IReadOnlyList<Todo> All() => _items;

    public Todo Add(string text)
    {
        var item = new Todo(_next++, text, false);
        _items.Add(item);
        return item;
    }
}
`,
      'Program.cs': `using System.Text.Json;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<TodoStore>();
var app = builder.Build();

app.MapGet("/health", () => Results.Json(new { ok = true }));

app.MapGet("/todos", (TodoStore store) => Results.Json(store.All()));

app.MapPost("/todos", async (HttpRequest request, TodoStore store) =>
{
    using var doc = await JsonDocument.ParseAsync(request.Body);
    var text = doc.RootElement.TryGetProperty("text", out var t) ? t.GetString() : null;
    text = text?.Trim();
    if (string.IsNullOrEmpty(text))
        return Results.Json(new { chyba = "Pole text je povinné" }, statusCode: StatusCodes.Status400BadRequest);
    var todo = store.Add(text);
    return Results.Json(todo, statusCode: StatusCodes.Status201Created);
});

app.MapGet("/demo/500", (HttpContext ctx) =>
{
    ctx.Response.StatusCode = StatusCodes.Status500InternalServerError;
    return Results.Json(new { chyba = "Interní chyba" });
});

app.MapFallback(_ => Results.Json(new { chyba = "Nenalezeno" }, statusCode: StatusCodes.Status404NotFound));

app.Run();
`,
    },
  };

  P['aspnet-azure'] = {
    title: 'ASP.NET na Azure',
    lesson: 'index10.html',
    runtime: 'node',
    entry: 'check.js',
    preview: false,
    folders: ['deploy'],
    files: {
      'README.txt': `Doplň Dockerfile a deploy/azure.yml.
Runtime aspnet, port 8080, image z ACR, health /health.
Heslo do YAML nepiš.
`,
      'Dockerfile': `# Úkol: build SDK, runtime aspnet, ASPNETCORE_URLS 8080, ENTRYPOINT dll
`,
      'deploy/azure.yml': `# Úkol: image z ACR, target_port 8080, health /health
`,
      'check.js': `const fs = require('fs');
function stripHash(text) {
  return String(text || '').replace(/#.*$/gm, '');
}
const docker = stripHash(fs.existsSync('Dockerfile') ? fs.readFileSync('Dockerfile', 'utf8') : '');
const yml = fs.existsSync('deploy/azure.yml') ? fs.readFileSync('deploy/azure.yml', 'utf8') : '';
let ok = true;
function need(label, hit) {
  console.log((hit ? 'OK  ' : 'CHYBA') + ' ' + label);
  if (!hit) ok = false;
}
need('runtime image aspnet', /dotnet\\/aspnet/i.test(docker));
need('ASPNETCORE_URLS 8080', /ASPNETCORE_URLS\\s*=\\s*http:\\/\\/\\+:8080/.test(docker));
need('EXPOSE 8080', /EXPOSE\\s+8080\\b/.test(docker));
need('ENTRYPOINT dll', /ENTRYPOINT\\s+\\[\\s*"dotnet"\\s*,\\s*"[^"]+\\.dll"\\s*\\]/.test(docker));
need('image z ACR', /image:\\s*\\S+\\.azurecr\\.io\\/\\S+/i.test(yml));
need('target_port 8080', /target_port:\\s*8080\\b/.test(yml));
need('health /health', /health:\\s*['"]?\\/health\\b/.test(yml));
if (/password\\s*:/i.test(yml) || /AccountKey=/i.test(yml) || /client_secret/i.test(yml)) {
  console.log('CHYBA heslo do deploy/azure.yml nepatří');
  ok = false;
}
if (!ok) {
  console.error('Uprav Dockerfile a deploy/azure.yml podle zadání.');
  process.exit(1);
}
console.log('Image poslouchá na 8080 a Azure cíl má /health.');
`,
    },
  };

  P["blazor-hello"] = {
    title: "Blazor nadpis",
    lesson: 'index10.html',
    runtime: 'aspnet',
    entry: 'BlazorLab.csproj',
    preview: false,
    server: true,
    probe: '/',
    folders: ["Components","Components/Layout","Components/Pages","wwwroot"],
    files: {
      'README.txt': `Doplň Components/Pages/Home.razor.
Nadpis h1 má být: Ahoj z Blazoru
Spustit nastartuje Blazor. Laboratoř pak otevře /.
`,
      "BlazorLab.csproj": `<Project Sdk="Microsoft.NET.Sdk.Web">

  <PropertyGroup>
    <TargetFramework>net10.0</TargetFramework>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
    <BlazorDisableThrowNavigationException>true</BlazorDisableThrowNavigationException>
  </PropertyGroup>

</Project>
`,
      "Components/App.razor": `<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <base href="/" />
    <ResourcePreloader />
    <link rel="stylesheet" href="@Assets["app.css"]" />
    <link rel="stylesheet" href="@Assets["BlazorLab.styles.css"]" />
    <ImportMap />
    <HeadOutlet />
</head>

<body>
    <Routes />
    <ReconnectModal />
    <script src="@Assets["_framework/blazor.web.js"]"></script>
</body>

</html>
`,
      "Components/Layout/MainLayout.razor": `@inherits LayoutComponentBase

@Body

<div id="blazor-error-ui" data-nosnippet>
    An unhandled error has occurred.
    <a href="." class="reload">Reload</a>
    <span class="dismiss">🗙</span>
</div>
`,
      "Components/Layout/MainLayout.razor.css": `#blazor-error-ui {
    color-scheme: light only;
    background: lightyellow;
    bottom: 0;
    box-shadow: 0 -1px 2px rgba(0, 0, 0, 0.2);
    box-sizing: border-box;
    display: none;
    left: 0;
    padding: 0.6rem 1.25rem 0.7rem 1.25rem;
    position: fixed;
    width: 100%;
    z-index: 1000;
}

    #blazor-error-ui .dismiss {
        cursor: pointer;
        position: absolute;
        right: 0.75rem;
        top: 0.5rem;
    }
`,
      "Components/Layout/ReconnectModal.razor": `<script type="module" src="@Assets["Components/Layout/ReconnectModal.razor.js"]"></script>

<dialog id="components-reconnect-modal" data-nosnippet>
    <div class="components-reconnect-container">
        <div class="components-rejoining-animation" aria-hidden="true">
            <div></div>
            <div></div>
        </div>
        <p class="components-reconnect-first-attempt-visible">
            Rejoining the server...
        </p>
        <p class="components-reconnect-repeated-attempt-visible">
            Rejoin failed... trying again in <span id="components-seconds-to-next-attempt"></span> seconds.
        </p>
        <p class="components-reconnect-failed-visible">
            Failed to rejoin.<br />Please retry or reload the page.
        </p>
        <button id="components-reconnect-button" class="components-reconnect-failed-visible">
            Retry
        </button>
        <p class="components-pause-visible">
            The session has been paused by the server.
        </p>
        <p class="components-resume-failed-visible">
            Failed to resume the session.<br />Please retry or reload the page.
        </p>
        <button id="components-resume-button" class="components-pause-visible components-resume-failed-visible">
            Resume
        </button>
    </div>
</dialog>
`,
      "Components/Layout/ReconnectModal.razor.css": `.components-reconnect-first-attempt-visible,
.components-reconnect-repeated-attempt-visible,
.components-reconnect-failed-visible,
.components-pause-visible,
.components-resume-failed-visible,
.components-rejoining-animation {
    display: none;
}

#components-reconnect-modal.components-reconnect-show .components-reconnect-first-attempt-visible,
#components-reconnect-modal.components-reconnect-show .components-rejoining-animation,
#components-reconnect-modal.components-reconnect-paused .components-pause-visible,
#components-reconnect-modal.components-reconnect-resume-failed .components-resume-failed-visible,
#components-reconnect-modal.components-reconnect-retrying,
#components-reconnect-modal.components-reconnect-retrying .components-reconnect-repeated-attempt-visible,
#components-reconnect-modal.components-reconnect-retrying .components-rejoining-animation,
#components-reconnect-modal.components-reconnect-failed,
#components-reconnect-modal.components-reconnect-failed .components-reconnect-failed-visible {
    display: block;
}


#components-reconnect-modal {
    background-color: white;
    width: 20rem;
    margin: 20vh auto;
    padding: 2rem;
    border: 0;
    border-radius: 0.5rem;
    box-shadow: 0 3px 6px 2px rgba(0, 0, 0, 0.3);
    opacity: 0;
    transition: display 0.5s allow-discrete, overlay 0.5s allow-discrete;
    animation: components-reconnect-modal-fadeOutOpacity 0.5s both;
    &[open]

{
    animation: components-reconnect-modal-slideUp 1.5s cubic-bezier(.05, .89, .25, 1.02) 0.3s, components-reconnect-modal-fadeInOpacity 0.5s ease-in-out 0.3s;
    animation-fill-mode: both;
}

}

#components-reconnect-modal::backdrop {
    background-color: rgba(0, 0, 0, 0.4);
    animation: components-reconnect-modal-fadeInOpacity 0.5s ease-in-out;
    opacity: 1;
}

@keyframes components-reconnect-modal-slideUp {
    0% {
        transform: translateY(30px) scale(0.95);
    }

    100% {
        transform: translateY(0);
    }
}

@keyframes components-reconnect-modal-fadeInOpacity {
    0% {
        opacity: 0;
    }

    100% {
        opacity: 1;
    }
}

@keyframes components-reconnect-modal-fadeOutOpacity {
    0% {
        opacity: 1;
    }

    100% {
        opacity: 0;
    }
}

.components-reconnect-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
}

#components-reconnect-modal p {
    margin: 0;
    text-align: center;
}

#components-reconnect-modal button {
    border: 0;
    background-color: #6b9ed2;
    color: white;
    padding: 4px 24px;
    border-radius: 4px;
}

    #components-reconnect-modal button:hover {
        background-color: #3b6ea2;
    }

    #components-reconnect-modal button:active {
        background-color: #6b9ed2;
    }

.components-rejoining-animation {
    position: relative;
    width: 80px;
    height: 80px;
}

    .components-rejoining-animation div {
        position: absolute;
        border: 3px solid #0087ff;
        opacity: 1;
        border-radius: 50%;
        animation: components-rejoining-animation 1.5s cubic-bezier(0, 0.2, 0.8, 1) infinite;
    }

        .components-rejoining-animation div:nth-child(2) {
            animation-delay: -0.5s;
        }

@keyframes components-rejoining-animation {
    0% {
        top: 40px;
        left: 40px;
        width: 0;
        height: 0;
        opacity: 0;
    }

    4.9% {
        top: 40px;
        left: 40px;
        width: 0;
        height: 0;
        opacity: 0;
    }

    5% {
        top: 40px;
        left: 40px;
        width: 0;
        height: 0;
        opacity: 1;
    }

    100% {
        top: 0px;
        left: 0px;
        width: 80px;
        height: 80px;
        opacity: 0;
    }
}
`,
      "Components/Layout/ReconnectModal.razor.js": `// Set up event handlers
const reconnectModal = document.getElementById("components-reconnect-modal");
reconnectModal.addEventListener("components-reconnect-state-changed", handleReconnectStateChanged);

const retryButton = document.getElementById("components-reconnect-button");
retryButton.addEventListener("click", retry);

const resumeButton = document.getElementById("components-resume-button");
resumeButton.addEventListener("click", resume);

function handleReconnectStateChanged(event) {
    if (event.detail.state === "show") {
        reconnectModal.showModal();
    } else if (event.detail.state === "hide") {
        reconnectModal.close();
    } else if (event.detail.state === "failed") {
        document.addEventListener("visibilitychange", retryWhenDocumentBecomesVisible);
    } else if (event.detail.state === "rejected") {
        location.reload();
    }
}

async function retry() {
    document.removeEventListener("visibilitychange", retryWhenDocumentBecomesVisible);

    try {
        // Reconnect will asynchronously return:
        // - true to mean success
        // - false to mean we reached the server, but it rejected the connection (e.g., unknown circuit ID)
        // - exception to mean we didn't reach the server (this can be sync or async)
        const successful = await Blazor.reconnect();
        if (!successful) {
            // We have been able to reach the server, but the circuit is no longer available.
            // We'll reload the page so the user can continue using the app as quickly as possible.
            const resumeSuccessful = await Blazor.resumeCircuit();
            if (!resumeSuccessful) {
                location.reload();
            } else {
                reconnectModal.close();
            }
        }
    } catch (err) {
        // We got an exception, server is currently unavailable
        document.addEventListener("visibilitychange", retryWhenDocumentBecomesVisible);
    }
}

async function resume() {
    try {
        const successful = await Blazor.resumeCircuit();
        if (!successful) {
            location.reload();
        }
    } catch {
        reconnectModal.classList.replace("components-reconnect-paused", "components-reconnect-resume-failed");
    }
}

async function retryWhenDocumentBecomesVisible() {
    if (document.visibilityState === "visible") {
        await retry();
    }
}
`,
      "Components/Pages/Error.razor": `@page "/Error"
@using System.Diagnostics

<PageTitle>Error</PageTitle>

<h1 class="text-danger">Error.</h1>
<h2 class="text-danger">An error occurred while processing your request.</h2>

@if (ShowRequestId)
{
    <p>
        <strong>Request ID:</strong> <code>@RequestId</code>
    </p>
}

<h3>Development Mode</h3>
<p>
    Swapping to <strong>Development</strong> environment will display more detailed information about the error that occurred.
</p>
<p>
    <strong>The Development environment shouldn't be enabled for deployed applications.</strong>
    It can result in displaying sensitive information from exceptions to end users.
    For local debugging, enable the <strong>Development</strong> environment by setting the <strong>ASPNETCORE_ENVIRONMENT</strong> environment variable to <strong>Development</strong>
    and restarting the app.
</p>

@code{
    [CascadingParameter]
    private HttpContext? HttpContext { get; set; }

    private string? RequestId { get; set; }
    private bool ShowRequestId => !string.IsNullOrEmpty(RequestId);

    protected override void OnInitialized() =>
        RequestId = Activity.Current?.Id ?? HttpContext?.TraceIdentifier;
}
`,
      "Components/Pages/Home.razor": `@page "/"

<PageTitle>Blazor</PageTitle>

<h1>Sem doplň nadpis</h1>
<p><a href="/not-found">Ukázka 404</a> · <a href="/chyba-serveru">Ukázka 500</a></p>
`,
      "Components/Pages/NotFound.razor": `@page "/not-found"
@layout MainLayout

<PageTitle>404</PageTitle>

<h1>404</h1>
<p>Stránka neexistuje.</p>
<p><a href="/">← Zpět na úvod</a></p>`,
      "Components/Pages/Status500.razor": `@page "/chyba-serveru"
@layout MainLayout

<PageTitle>500</PageTitle>

<h1>500</h1>
<p>Na serveru se něco pokazilo. Zkus to znovu později.</p>
<p><a href="/">← Zpět na úvod</a></p>`,
      "Components/Routes.razor": `<Router AppAssembly="typeof(Program).Assembly" NotFoundPage="typeof(Pages.NotFound)">
    <Found Context="routeData">
        <RouteView RouteData="routeData" DefaultLayout="typeof(Layout.MainLayout)" />
        <FocusOnNavigate RouteData="routeData" Selector="h1" />
    </Found>
</Router>
`,
      "Components/_Imports.razor": `@using System.Net.Http
@using System.Net.Http.Json
@using Microsoft.AspNetCore.Components.Forms
@using Microsoft.AspNetCore.Components.Routing
@using Microsoft.AspNetCore.Components.Web
@using static Microsoft.AspNetCore.Components.Web.RenderMode
@using Microsoft.AspNetCore.Components.Web.Virtualization
@using Microsoft.JSInterop
@using BlazorLab
@using BlazorLab.Components
@using BlazorLab.Components.Layout
`,
      "Program.cs": `using BlazorLab.Components;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddRazorComponents()
    .AddInteractiveServerComponents();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error", createScopeForErrors: true);
}
app.UseStatusCodePagesWithReExecute("/not-found", createScopeForStatusCodePages: true);
app.UseAntiforgery();

app.MapStaticAssets();
app.MapRazorComponents<App>()
    .AddInteractiveServerRenderMode();

app.Run();
`,
      "appsettings.json": `{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "AllowedHosts": "*"
}
`,
      "wwwroot/app.css": `h1:focus {
    outline: none;
}

.valid.modified:not([type=checkbox]) {
    outline: 1px solid #26b050;
}

.invalid {
    outline: 1px solid #e50000;
}

.validation-message {
    color: #e50000;
}

.blazor-error-boundary {
    background: url(data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTYiIGhlaWdodD0iNDkiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIG92ZXJmbG93PSJoaWRkZW4iPjxkZWZzPjxjbGlwUGF0aCBpZD0iY2xpcDAiPjxyZWN0IHg9IjIzNSIgeT0iNTEiIHdpZHRoPSI1NiIgaGVpZ2h0PSI0OSIvPjwvY2xpcFBhdGg+PC9kZWZzPjxnIGNsaXAtcGF0aD0idXJsKCNjbGlwMCkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0yMzUgLTUxKSI+PHBhdGggZD0iTTI2My41MDYgNTFDMjY0LjcxNyA1MSAyNjUuODEzIDUxLjQ4MzcgMjY2LjYwNiA1Mi4yNjU4TDI2Ny4wNTIgNTIuNzk4NyAyNjcuNTM5IDUzLjYyODMgMjkwLjE4NSA5Mi4xODMxIDI5MC41NDUgOTIuNzk1IDI5MC42NTYgOTIuOTk2QzI5MC44NzcgOTMuNTEzIDI5MSA5NC4wODE1IDI5MSA5NC42NzgyIDI5MSA5Ny4wNjUxIDI4OS4wMzggOTkgMjg2LjYxNyA5OUwyNDAuMzgzIDk5QzIzNy45NjMgOTkgMjM2IDk3LjA2NTEgMjM2IDk0LjY3ODIgMjM2IDk0LjM3OTkgMjM2LjAzMSA5NC4wODg2IDIzNi4wODkgOTMuODA3MkwyMzYuMzM4IDkzLjAxNjIgMjM2Ljg1OCA5Mi4xMzE0IDI1OS40NzMgNTMuNjI5NCAyNTkuOTYxIDUyLjc5ODUgMjYwLjQwNyA1Mi4yNjU4QzI2MS4yIDUxLjQ4MzcgMjYyLjI5NiA1MSAyNjMuNTA2IDUxWk0yNjMuNTg2IDY2LjAxODNDMjYwLjczNyA2Ni4wMTgzIDI1OS4zMTMgNjcuMTI0NSAyNTkuMzEzIDY5LjMzNyAyNTkuMzEzIDY5LjYxMDIgMjU5LjMzMiA2OS44NjA4IDI1OS4zNzEgNzAuMDg4N0wyNjEuNzk1IDg0LjAxNjEgMjY1LjM4IDg0LjAxNjEgMjY3LjgyMSA2OS43NDc1QzI2Ny44NiA2OS43MzA5IDI2Ny44NzkgNjkuNTg3NyAyNjcuODc5IDY5LjMxNzkgMjY3Ljg3OSA2Ny4xMTgyIDI2Ni40NDggNjYuMDE4MyAyNjMuNTg2IDY2LjAxODNaTTI2My41NzYgODYuMDU0N0MyNjEuMDQ5IDg2LjA1NDcgMjU5Ljc4NiA4Ny4zMDA1IDI1OS43ODYgODkuNzkyMSAyNTkuNzg2IDkyLjI4MzcgMjYxLjA0OSA5My41Mjk1IDI2My41NzYgOTMuNTI5NSAyNjYuMTE2IDkzLjUyOTUgMjY3LjM4NyA5Mi4yODM3IDI2Ny4zODcgODkuNzkyMSAyNjcuMzg3IDg3LjMwMDUgMjY2LjExNiA4Ni4wNTQ3IDI2My41NzYgODYuMDU0N1oiIGZpbGw9IiNGRkU1MDAiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvZz48L3N2Zz4=) no-repeat 1rem/1.8rem, #b32121;
    padding: 1rem 1rem 1rem 3.7rem;
    color: white;
}

    .blazor-error-boundary::after {
        content: "An error has occurred."
    }

.darker-border-checkbox.form-check-input {
    border-color: #929292;
}

.form-floating > .form-control-plaintext::placeholder, .form-floating > .form-control::placeholder {
    color: var(--bs-secondary-color);
    text-align: end;
}

.form-floating > .form-control-plaintext:focus::placeholder, .form-floating > .form-control:focus::placeholder {
    text-align: start;
}`,
    },
  };

  P["blazor-counter"] = {
    title: "Blazor počítadlo",
    lesson: 'index10.html',
    runtime: 'aspnet',
    entry: 'BlazorLab.csproj',
    preview: false,
    server: true,
    probe: '/',
    folders: ["Components","Components/Layout","Components/Pages","wwwroot"],
    files: {
      'README.txt': `Doplň Components/Pages/Home.razor.
Tlačítko má zvyšovat count.
Stránka už má @rendermode InteractiveServer, jinak klik nic neudělá.
`,
      "BlazorLab.csproj": `<Project Sdk="Microsoft.NET.Sdk.Web">

  <PropertyGroup>
    <TargetFramework>net10.0</TargetFramework>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
    <BlazorDisableThrowNavigationException>true</BlazorDisableThrowNavigationException>
  </PropertyGroup>

</Project>
`,
      "Components/App.razor": `<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <base href="/" />
    <ResourcePreloader />
    <link rel="stylesheet" href="@Assets["app.css"]" />
    <link rel="stylesheet" href="@Assets["BlazorLab.styles.css"]" />
    <ImportMap />
    <HeadOutlet />
</head>

<body>
    <Routes />
    <ReconnectModal />
    <script src="@Assets["_framework/blazor.web.js"]"></script>
</body>

</html>
`,
      "Components/Layout/MainLayout.razor": `@inherits LayoutComponentBase

@Body

<div id="blazor-error-ui" data-nosnippet>
    An unhandled error has occurred.
    <a href="." class="reload">Reload</a>
    <span class="dismiss">🗙</span>
</div>
`,
      "Components/Layout/MainLayout.razor.css": `#blazor-error-ui {
    color-scheme: light only;
    background: lightyellow;
    bottom: 0;
    box-shadow: 0 -1px 2px rgba(0, 0, 0, 0.2);
    box-sizing: border-box;
    display: none;
    left: 0;
    padding: 0.6rem 1.25rem 0.7rem 1.25rem;
    position: fixed;
    width: 100%;
    z-index: 1000;
}

    #blazor-error-ui .dismiss {
        cursor: pointer;
        position: absolute;
        right: 0.75rem;
        top: 0.5rem;
    }
`,
      "Components/Layout/ReconnectModal.razor": `<script type="module" src="@Assets["Components/Layout/ReconnectModal.razor.js"]"></script>

<dialog id="components-reconnect-modal" data-nosnippet>
    <div class="components-reconnect-container">
        <div class="components-rejoining-animation" aria-hidden="true">
            <div></div>
            <div></div>
        </div>
        <p class="components-reconnect-first-attempt-visible">
            Rejoining the server...
        </p>
        <p class="components-reconnect-repeated-attempt-visible">
            Rejoin failed... trying again in <span id="components-seconds-to-next-attempt"></span> seconds.
        </p>
        <p class="components-reconnect-failed-visible">
            Failed to rejoin.<br />Please retry or reload the page.
        </p>
        <button id="components-reconnect-button" class="components-reconnect-failed-visible">
            Retry
        </button>
        <p class="components-pause-visible">
            The session has been paused by the server.
        </p>
        <p class="components-resume-failed-visible">
            Failed to resume the session.<br />Please retry or reload the page.
        </p>
        <button id="components-resume-button" class="components-pause-visible components-resume-failed-visible">
            Resume
        </button>
    </div>
</dialog>
`,
      "Components/Layout/ReconnectModal.razor.css": `.components-reconnect-first-attempt-visible,
.components-reconnect-repeated-attempt-visible,
.components-reconnect-failed-visible,
.components-pause-visible,
.components-resume-failed-visible,
.components-rejoining-animation {
    display: none;
}

#components-reconnect-modal.components-reconnect-show .components-reconnect-first-attempt-visible,
#components-reconnect-modal.components-reconnect-show .components-rejoining-animation,
#components-reconnect-modal.components-reconnect-paused .components-pause-visible,
#components-reconnect-modal.components-reconnect-resume-failed .components-resume-failed-visible,
#components-reconnect-modal.components-reconnect-retrying,
#components-reconnect-modal.components-reconnect-retrying .components-reconnect-repeated-attempt-visible,
#components-reconnect-modal.components-reconnect-retrying .components-rejoining-animation,
#components-reconnect-modal.components-reconnect-failed,
#components-reconnect-modal.components-reconnect-failed .components-reconnect-failed-visible {
    display: block;
}


#components-reconnect-modal {
    background-color: white;
    width: 20rem;
    margin: 20vh auto;
    padding: 2rem;
    border: 0;
    border-radius: 0.5rem;
    box-shadow: 0 3px 6px 2px rgba(0, 0, 0, 0.3);
    opacity: 0;
    transition: display 0.5s allow-discrete, overlay 0.5s allow-discrete;
    animation: components-reconnect-modal-fadeOutOpacity 0.5s both;
    &[open]

{
    animation: components-reconnect-modal-slideUp 1.5s cubic-bezier(.05, .89, .25, 1.02) 0.3s, components-reconnect-modal-fadeInOpacity 0.5s ease-in-out 0.3s;
    animation-fill-mode: both;
}

}

#components-reconnect-modal::backdrop {
    background-color: rgba(0, 0, 0, 0.4);
    animation: components-reconnect-modal-fadeInOpacity 0.5s ease-in-out;
    opacity: 1;
}

@keyframes components-reconnect-modal-slideUp {
    0% {
        transform: translateY(30px) scale(0.95);
    }

    100% {
        transform: translateY(0);
    }
}

@keyframes components-reconnect-modal-fadeInOpacity {
    0% {
        opacity: 0;
    }

    100% {
        opacity: 1;
    }
}

@keyframes components-reconnect-modal-fadeOutOpacity {
    0% {
        opacity: 1;
    }

    100% {
        opacity: 0;
    }
}

.components-reconnect-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
}

#components-reconnect-modal p {
    margin: 0;
    text-align: center;
}

#components-reconnect-modal button {
    border: 0;
    background-color: #6b9ed2;
    color: white;
    padding: 4px 24px;
    border-radius: 4px;
}

    #components-reconnect-modal button:hover {
        background-color: #3b6ea2;
    }

    #components-reconnect-modal button:active {
        background-color: #6b9ed2;
    }

.components-rejoining-animation {
    position: relative;
    width: 80px;
    height: 80px;
}

    .components-rejoining-animation div {
        position: absolute;
        border: 3px solid #0087ff;
        opacity: 1;
        border-radius: 50%;
        animation: components-rejoining-animation 1.5s cubic-bezier(0, 0.2, 0.8, 1) infinite;
    }

        .components-rejoining-animation div:nth-child(2) {
            animation-delay: -0.5s;
        }

@keyframes components-rejoining-animation {
    0% {
        top: 40px;
        left: 40px;
        width: 0;
        height: 0;
        opacity: 0;
    }

    4.9% {
        top: 40px;
        left: 40px;
        width: 0;
        height: 0;
        opacity: 0;
    }

    5% {
        top: 40px;
        left: 40px;
        width: 0;
        height: 0;
        opacity: 1;
    }

    100% {
        top: 0px;
        left: 0px;
        width: 80px;
        height: 80px;
        opacity: 0;
    }
}
`,
      "Components/Layout/ReconnectModal.razor.js": `// Set up event handlers
const reconnectModal = document.getElementById("components-reconnect-modal");
reconnectModal.addEventListener("components-reconnect-state-changed", handleReconnectStateChanged);

const retryButton = document.getElementById("components-reconnect-button");
retryButton.addEventListener("click", retry);

const resumeButton = document.getElementById("components-resume-button");
resumeButton.addEventListener("click", resume);

function handleReconnectStateChanged(event) {
    if (event.detail.state === "show") {
        reconnectModal.showModal();
    } else if (event.detail.state === "hide") {
        reconnectModal.close();
    } else if (event.detail.state === "failed") {
        document.addEventListener("visibilitychange", retryWhenDocumentBecomesVisible);
    } else if (event.detail.state === "rejected") {
        location.reload();
    }
}

async function retry() {
    document.removeEventListener("visibilitychange", retryWhenDocumentBecomesVisible);

    try {
        // Reconnect will asynchronously return:
        // - true to mean success
        // - false to mean we reached the server, but it rejected the connection (e.g., unknown circuit ID)
        // - exception to mean we didn't reach the server (this can be sync or async)
        const successful = await Blazor.reconnect();
        if (!successful) {
            // We have been able to reach the server, but the circuit is no longer available.
            // We'll reload the page so the user can continue using the app as quickly as possible.
            const resumeSuccessful = await Blazor.resumeCircuit();
            if (!resumeSuccessful) {
                location.reload();
            } else {
                reconnectModal.close();
            }
        }
    } catch (err) {
        // We got an exception, server is currently unavailable
        document.addEventListener("visibilitychange", retryWhenDocumentBecomesVisible);
    }
}

async function resume() {
    try {
        const successful = await Blazor.resumeCircuit();
        if (!successful) {
            location.reload();
        }
    } catch {
        reconnectModal.classList.replace("components-reconnect-paused", "components-reconnect-resume-failed");
    }
}

async function retryWhenDocumentBecomesVisible() {
    if (document.visibilityState === "visible") {
        await retry();
    }
}
`,
      "Components/Pages/Error.razor": `@page "/Error"
@using System.Diagnostics

<PageTitle>Error</PageTitle>

<h1 class="text-danger">Error.</h1>
<h2 class="text-danger">An error occurred while processing your request.</h2>

@if (ShowRequestId)
{
    <p>
        <strong>Request ID:</strong> <code>@RequestId</code>
    </p>
}

<h3>Development Mode</h3>
<p>
    Swapping to <strong>Development</strong> environment will display more detailed information about the error that occurred.
</p>
<p>
    <strong>The Development environment shouldn't be enabled for deployed applications.</strong>
    It can result in displaying sensitive information from exceptions to end users.
    For local debugging, enable the <strong>Development</strong> environment by setting the <strong>ASPNETCORE_ENVIRONMENT</strong> environment variable to <strong>Development</strong>
    and restarting the app.
</p>

@code{
    [CascadingParameter]
    private HttpContext? HttpContext { get; set; }

    private string? RequestId { get; set; }
    private bool ShowRequestId => !string.IsNullOrEmpty(RequestId);

    protected override void OnInitialized() =>
        RequestId = Activity.Current?.Id ?? HttpContext?.TraceIdentifier;
}
`,
      "Components/Pages/Home.razor": `@page "/"
@rendermode InteractiveServer

<PageTitle>Počítadlo</PageTitle>

<h1>Počítadlo</h1>
<p>Aktuálně: @count</p>
<button type="button" @onclick="Zvysit">+1</button>
<p><a href="/not-found">Ukázka 404</a> · <a href="/chyba-serveru">Ukázka 500</a></p>

@code {
    private int count = 0;
    private void Zvysit() => count++;
}
`,
      "Components/Pages/NotFound.razor": `@page "/not-found"
@layout MainLayout

<PageTitle>404</PageTitle>

<h1>404</h1>
<p>Stránka neexistuje.</p>
<p><a href="/">← Zpět na úvod</a></p>`,
      "Components/Pages/Status500.razor": `@page "/chyba-serveru"
@layout MainLayout

<PageTitle>500</PageTitle>

<h1>500</h1>
<p>Na serveru se něco pokazilo. Zkus to znovu později.</p>
<p><a href="/">← Zpět na úvod</a></p>`,
      "Components/Routes.razor": `<Router AppAssembly="typeof(Program).Assembly" NotFoundPage="typeof(Pages.NotFound)">
    <Found Context="routeData">
        <RouteView RouteData="routeData" DefaultLayout="typeof(Layout.MainLayout)" />
        <FocusOnNavigate RouteData="routeData" Selector="h1" />
    </Found>
</Router>
`,
      "Components/_Imports.razor": `@using System.Net.Http
@using System.Net.Http.Json
@using Microsoft.AspNetCore.Components.Forms
@using Microsoft.AspNetCore.Components.Routing
@using Microsoft.AspNetCore.Components.Web
@using static Microsoft.AspNetCore.Components.Web.RenderMode
@using Microsoft.AspNetCore.Components.Web.Virtualization
@using Microsoft.JSInterop
@using BlazorLab
@using BlazorLab.Components
@using BlazorLab.Components.Layout
`,
      "Program.cs": `using BlazorLab.Components;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddRazorComponents()
    .AddInteractiveServerComponents();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error", createScopeForErrors: true);
}
app.UseStatusCodePagesWithReExecute("/not-found", createScopeForStatusCodePages: true);
app.UseAntiforgery();

app.MapStaticAssets();
app.MapRazorComponents<App>()
    .AddInteractiveServerRenderMode();

app.Run();
`,
      "appsettings.json": `{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "AllowedHosts": "*"
}
`,
      "wwwroot/app.css": `h1:focus {
    outline: none;
}

.valid.modified:not([type=checkbox]) {
    outline: 1px solid #26b050;
}

.invalid {
    outline: 1px solid #e50000;
}

.validation-message {
    color: #e50000;
}

.blazor-error-boundary {
    background: url(data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTYiIGhlaWdodD0iNDkiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIG92ZXJmbG93PSJoaWRkZW4iPjxkZWZzPjxjbGlwUGF0aCBpZD0iY2xpcDAiPjxyZWN0IHg9IjIzNSIgeT0iNTEiIHdpZHRoPSI1NiIgaGVpZ2h0PSI0OSIvPjwvY2xpcFBhdGg+PC9kZWZzPjxnIGNsaXAtcGF0aD0idXJsKCNjbGlwMCkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0yMzUgLTUxKSI+PHBhdGggZD0iTTI2My41MDYgNTFDMjY0LjcxNyA1MSAyNjUuODEzIDUxLjQ4MzcgMjY2LjYwNiA1Mi4yNjU4TDI2Ny4wNTIgNTIuNzk4NyAyNjcuNTM5IDUzLjYyODMgMjkwLjE4NSA5Mi4xODMxIDI5MC41NDUgOTIuNzk1IDI5MC42NTYgOTIuOTk2QzI5MC44NzcgOTMuNTEzIDI5MSA5NC4wODE1IDI5MSA5NC42NzgyIDI5MSA5Ny4wNjUxIDI4OS4wMzggOTkgMjg2LjYxNyA5OUwyNDAuMzgzIDk5QzIzNy45NjMgOTkgMjM2IDk3LjA2NTEgMjM2IDk0LjY3ODIgMjM2IDk0LjM3OTkgMjM2LjAzMSA5NC4wODg2IDIzNi4wODkgOTMuODA3MkwyMzYuMzM4IDkzLjAxNjIgMjM2Ljg1OCA5Mi4xMzE0IDI1OS40NzMgNTMuNjI5NCAyNTkuOTYxIDUyLjc5ODUgMjYwLjQwNyA1Mi4yNjU4QzI2MS4yIDUxLjQ4MzcgMjYyLjI5NiA1MSAyNjMuNTA2IDUxWk0yNjMuNTg2IDY2LjAxODNDMjYwLjczNyA2Ni4wMTgzIDI1OS4zMTMgNjcuMTI0NSAyNTkuMzEzIDY5LjMzNyAyNTkuMzEzIDY5LjYxMDIgMjU5LjMzMiA2OS44NjA4IDI1OS4zNzEgNzAuMDg4N0wyNjEuNzk1IDg0LjAxNjEgMjY1LjM4IDg0LjAxNjEgMjY3LjgyMSA2OS43NDc1QzI2Ny44NiA2OS43MzA5IDI2Ny44NzkgNjkuNTg3NyAyNjcuODc5IDY5LjMxNzkgMjY3Ljg3OSA2Ny4xMTgyIDI2Ni40NDggNjYuMDE4MyAyNjMuNTg2IDY2LjAxODNaTTI2My41NzYgODYuMDU0N0MyNjEuMDQ5IDg2LjA1NDcgMjU5Ljc4NiA4Ny4zMDA1IDI1OS43ODYgODkuNzkyMSAyNTkuNzg2IDkyLjI4MzcgMjYxLjA0OSA5My41Mjk1IDI2My41NzYgOTMuNTI5NSAyNjYuMTE2IDkzLjUyOTUgMjY3LjM4NyA5Mi4yODM3IDI2Ny4zODcgODkuNzkyMSAyNjcuMzg3IDg3LjMwMDUgMjY2LjExNiA4Ni4wNTQ3IDI2My41NzYgODYuMDU0N1oiIGZpbGw9IiNGRkU1MDAiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvZz48L3N2Zz4=) no-repeat 1rem/1.8rem, #b32121;
    padding: 1rem 1rem 1rem 3.7rem;
    color: white;
}

    .blazor-error-boundary::after {
        content: "An error has occurred."
    }

.darker-border-checkbox.form-check-input {
    border-color: #929292;
}

.form-floating > .form-control-plaintext::placeholder, .form-floating > .form-control::placeholder {
    color: var(--bs-secondary-color);
    text-align: end;
}

.form-floating > .form-control-plaintext:focus::placeholder, .form-floating > .form-control:focus::placeholder {
    text-align: start;
}`,
    },
  };

  const WEB_SHELL = (title, body) => `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
${body}
  <script src="js/app.js"></script>
</body>
</html>
`;

  P['html-formular'] = {
    title: 'HTML formulář',
    lesson: 'index.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css', 'js'],
    files: Object.assign({}, WEB_ERROR_FILES, {
      'index.html': WEB_SHELL('Formulář', `  <form class="karta" id="kontakt">
    <h1>Napiš nám</h1>
    <label>Jméno <input name="jmeno" required /></label>
    <label>E-mail <input name="email" type="email" required /></label>
    <label>Zpráva <textarea name="zprava" rows="4" required></textarea></label>
    <button type="submit">Odeslat</button>
    <p id="stav" hidden>Děkujeme, formulář je vyplněný.</p>
    <p class="err-links"><a href="404.html">404</a> · <a href="500.html">500</a></p>
  </form>`),
      'css/style.css': `body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eef1f8; font-family: system-ui, sans-serif; }
.karta { width: min(420px, 92vw); background: white; padding: 24px; border-radius: 16px; display: grid; gap: 12px; }
label { display: grid; gap: 4px; font-size: .9rem; }
input, textarea { font: inherit; padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 8px; }
button { background: #2563eb; color: white; border: 0; padding: 10px 14px; border-radius: 8px; cursor: pointer; }
.err-links { margin: 0; font-size: .85rem; }
`,
      'js/app.js': `document.getElementById('kontakt').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('stav').hidden = false;
});
`,
    }),
  };

  P['css-grid'] = {
    title: 'CSS mřížka karet',
    lesson: 'index.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css'],
    files: Object.assign({}, WEB_ERROR_FILES, {
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Mřížka</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <h1>Kurzy</h1>
  <section class="mrizka">
    <article><h2>HTML</h2><p>Kostra stránky.</p></article>
    <article><h2>CSS</h2><p>Barvy, mezery, mřížka.</p></article>
    <article><h2>JS</h2><p>Chování po kliknutí.</p></article>
  </section>
  <p class="err-links"><a href="404.html">404</a> · <a href="500.html">500</a></p>
</body>
</html>
`,
      'css/style.css': `body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; background: #0f172a; color: #e2e8f0; }
.mrizka { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
article { background: #1e293b; padding: 18px; border-radius: 14px; }
.err-links a { color: #93c5fd; }
@media (max-width: 700px) {
  .mrizka { grid-template-columns: 1fr; }
}
`,
    }),
  };

  P['js-ukoly'] = {
    title: 'JS seznam úkolů',
    lesson: 'index.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css', 'js'],
    files: Object.assign({}, WEB_ERROR_FILES, {
      'index.html': WEB_SHELL('Úkoly', `  <main class="karta">
    <h1>Úkoly</h1>
    <form id="novy">
      <input id="text" placeholder="Nový úkol" required />
      <button type="submit">Přidat</button>
    </form>
    <ul id="seznam"></ul>
    <p class="err-links"><a href="404.html">404</a> · <a href="500.html">500</a></p>
  </main>`),
      'css/style.css': `body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f8fafc; font-family: system-ui, sans-serif; }
.karta { width: min(420px, 92vw); background: white; padding: 24px; border-radius: 16px; }
form { display: flex; gap: 8px; }
input { flex: 1; padding: 8px; }
li.hotovo { text-decoration: line-through; color: #64748b; cursor: pointer; }
li { cursor: pointer; padding: 6px 0; }
`,
      'js/app.js': `const seznam = document.getElementById('seznam');
const ukoly = [
  { text: 'Naučit DOM', hotovo: true },
  { text: 'Napsat seznam', hotovo: false },
];

function vykresli() {
  seznam.innerHTML = '';
  ukoly.forEach((ukol, i) => {
    const li = document.createElement('li');
    li.textContent = (ukol.hotovo ? '✅ ' : '⬜ ') + ukol.text;
    li.className = ukol.hotovo ? 'hotovo' : '';
    li.addEventListener('click', () => {
      ukoly[i].hotovo = !ukoly[i].hotovo;
      vykresli();
    });
    seznam.appendChild(li);
  });
}

document.getElementById('novy').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('text');
  const text = input.value.trim();
  if (!text) return;
  ukoly.push({ text, hotovo: false });
  input.value = '';
  vykresli();
});

vykresli();
`,
    }),
  };

  P['react-filtr'] = {
    title: 'React filtr seznamu',
    lesson: 'index2.html',
    runtime: 'react',
    entry: 'src/main.tsx',
    preview: true,
    folders: ['src'],
    files: {
      'tsconfig.json': REACT_TSCONFIG,
      '404.html': LAB_HTML_404,
      '500.html': LAB_HTML_500,
      'css/errors.css': LAB_CSS_ERRORS,
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head><meta charset="UTF-8" /><title>Filtr</title></head>
<body>
  <div id="root"></div>
  <script type="module" src="src/main.tsx"></script>
</body>
</html>
`,
      'src/index.css': `body { font-family: sans-serif; padding: 24px; background: #f8fafc; }
button { margin-right: 8px; }
li.hotovo { color: #64748b; text-decoration: line-through; }
`,
      'src/main.tsx': `import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
`,
      'src/App.tsx': `import { useState } from 'react';

type Todo = { id: number; text: string; hotovo: boolean };
type Filtr = 'vse' | 'otevrene' | 'hotove';

const DATA: Todo[] = [
  { id: 1, text: 'Naučit komponenty', hotovo: true },
  { id: 2, text: 'Filtrovat seznam', hotovo: false },
  { id: 3, text: 'Spustit náhled', hotovo: false },
];

export default function App() {
  const [filtr, setFiltr] = useState<Filtr>('vse');
  const viditelne = DATA.filter((u) => {
    if (filtr === 'otevrene') return !u.hotovo;
    if (filtr === 'hotove') return u.hotovo;
    return true;
  });

  return (
    <main>
      <h1>Filtr úkolů</h1>
      <p>
        <button type="button" onClick={() => setFiltr('vse')}>Vše</button>
        <button type="button" onClick={() => setFiltr('otevrene')}>Otevřené</button>
        <button type="button" onClick={() => setFiltr('hotove')}>Hotové</button>
      </p>
      <ul>
        {viditelne.map((u) => (
          <li key={u.id} className={u.hotovo ? 'hotovo' : ''}>{u.text}</li>
        ))}
      </ul>
    </main>
  );
}
`,
    },
  };

  P['react-efekt'] = {
    title: 'React useEffect',
    lesson: 'index2.html',
    runtime: 'react',
    entry: 'src/main.tsx',
    preview: true,
    folders: ['src'],
    files: {
      'tsconfig.json': REACT_TSCONFIG,
      '404.html': LAB_HTML_404,
      '500.html': LAB_HTML_500,
      'css/errors.css': LAB_CSS_ERRORS,
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head><meta charset="UTF-8" /><title>Efekt</title></head>
<body>
  <div id="root"></div>
  <script type="module" src="src/main.tsx"></script>
</body>
</html>
`,
      'src/index.css': `body { font-family: sans-serif; padding: 24px; }
`,
      'src/main.tsx': `import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
`,
      'src/App.tsx': `import { useEffect, useState } from 'react';

export default function App() {
  const [sekundy, setSekundy] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setSekundy((n) => n + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <main>
      <h1>Časovač</h1>
      <p>Běží {sekundy} s</p>
    </main>
  );
}
`,
    },
  };

  P['node-soubory'] = {
    title: 'Node čtení souboru',
    lesson: 'index3.html',
    runtime: 'node',
    entry: 'index.js',
    preview: false,
    folders: ['data'],
    files: {
      'data/pozdrav.txt': 'Ahoj ze souboru data/pozdrav.txt\n',
      'index.js': `const fs = require('fs');
const path = require('path');

const soubor = path.join(__dirname, 'data', 'pozdrav.txt');
const text = fs.readFileSync(soubor, 'utf8');
console.log(text.trim());
console.log('Počet znaků:', text.trim().length);
`,
    },
  };

  P['node-http'] = {
    title: 'Node HTTP stavy',
    lesson: 'index3.html',
    runtime: 'express',
    entry: 'server.js',
    preview: false,
    server: true,
    probe: '/health',
    folders: [],
    files: {
      'server.js': `const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

app.get('/demo/500', (req, res, next) => {
  next(new Error('Ukázka interní chyby'));
});

app.use((req, res) => {
  res.status(404).json({ chyba: 'Nenalezeno' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ chyba: 'Interní chyba' });
});

app.listen(PORT, () => console.log('HTTP demo na portu ' + PORT));
`,
    },
  };

  P['ts-moduly'] = {
    title: 'TypeScript moduly',
    lesson: 'index4.html',
    runtime: 'ts',
    entry: 'src/index.ts',
    preview: false,
    folders: ['src'],
    files: {
      'tsconfig.json': `{
  "compilerOptions": {
    "target": "ES2021",
    "module": "commonjs",
    "strict": true,
    "outDir": "dist",
    "rootDir": "src"
  },
  "include": ["src"]
}
`,
      'src/matika.ts': `export function soucet(a: number, b: number): number {
  return a + b;
}

export function prumer(cisla: number[]): number {
  if (!cisla.length) return 0;
  return cisla.reduce((s, n) => s + n, 0) / cisla.length;
}
`,
      'src/index.ts': `import { prumer, soucet } from './matika';

console.log('součet', soucet(2, 3));
console.log('průměr', prumer([2, 4, 6]));
`,
    },
  };

  P['ts-union'] = {
    title: 'TypeScript union',
    lesson: 'index4.html',
    runtime: 'ts',
    entry: 'src/index.ts',
    preview: false,
    folders: ['src'],
    files: {
      'tsconfig.json': `{
  "compilerOptions": {
    "target": "ES2021",
    "module": "commonjs",
    "strict": true,
    "outDir": "dist",
    "rootDir": "src"
  },
  "include": ["src"]
}
`,
      'src/index.ts': `type Stav = 'ceka' | 'bezi' | 'hotovo';

function popis(stav: Stav): string {
  switch (stav) {
    case 'ceka': return 'Úkol čeká';
    case 'bezi': return 'Úkol běží';
    case 'hotovo': return 'Úkol je hotový';
  }
}

const stavy: Stav[] = ['ceka', 'bezi', 'hotovo'];
stavy.forEach((stav) => console.log(popis(stav)));
`,
    },
  };

  P['sql-agregace'] = {
    title: 'SQL COUNT a GROUP BY',
    lesson: 'index5.html',
    runtime: 'sql',
    entry: 'queries/agregace.sql',
    preview: true,
    folders: ['db', 'queries'],
    files: {
      'db/schema.sql': `CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  jmeno TEXT NOT NULL
);
CREATE TABLE todos (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL,
  text TEXT NOT NULL,
  hotovo INTEGER NOT NULL DEFAULT 0
);
`,
      'db/seed.sql': `INSERT INTO users (id, jmeno) VALUES (1, 'Anna'), (2, 'Petr'), (3, 'Eva');
INSERT INTO todos (id, user_id, text, hotovo) VALUES
  (1, 1, 'Nakoupit', 0),
  (2, 1, 'Naučit JOIN', 1),
  (3, 1, 'Napsat API', 0),
  (4, 2, 'Otestovat SQL', 1);
`,
      'queries/agregace.sql': `SELECT users.jmeno, COUNT(todos.id) AS pocet
FROM users
LEFT JOIN todos ON todos.user_id = users.id
GROUP BY users.id, users.jmeno
ORDER BY pocet DESC;
`,
      'queries/hotovo.sql': `SELECT hotovo, COUNT(*) AS pocet
FROM todos
GROUP BY hotovo;
`,
    },
  };

  P['nosql-dokumenty'] = {
    title: 'NoSQL dokumenty v JS',
    lesson: 'index5.html',
    runtime: 'node',
    entry: 'index.js',
    preview: false,
    folders: ['data'],
    files: {
      'data/todos.json': `[
  { "id": 1, "text": "Nakoupit", "stitky": ["obchod"], "hotovo": false },
  { "id": 2, "text": "Naučit JOIN", "stitky": ["skola"], "hotovo": true }
]
`,
      'index.js': `const fs = require('fs');
const path = require('path');

const raw = fs.readFileSync(path.join(__dirname, 'data', 'todos.json'), 'utf8').replace(/^\uFEFF/, '');
const todos = JSON.parse(raw);

todos.push({ id: 3, text: 'Vyzkoušet dokument', stitky: ['lab'], hotovo: false });

const skola = todos.filter((t) => t.stitky.includes('skola'));
console.log('vše', JSON.stringify(todos, null, 2));
console.log('štítek skola', JSON.stringify(skola, null, 2));
`,
    },
  };

  const TS_LAB = `{
  "compilerOptions": {
    "target": "ES2021",
    "module": "commonjs",
    "strict": true,
    "outDir": "dist",
    "rootDir": "src"
  },
  "include": ["src"]
}
`;

  P['html-tabulka'] = {
    title: 'HTML tabulka',
    lesson: 'index.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css', 'js'],
    files: Object.assign({}, WEB_ERROR_FILES, {
      'index.html': WEB_SHELL('Tabulka', `  <main class="karta">
    <h1>Rozvrh</h1>
    <table>
      <thead>
        <tr><th>Den</th><th>Téma</th><th>Minuty</th></tr>
      </thead>
      <tbody>
        <tr><td>Po</td><td>HTML</td><td>45</td></tr>
        <tr><td>Út</td><td>CSS</td><td>45</td></tr>
        <tr><td>St</td><td>JavaScript</td><td>60</td></tr>
      </tbody>
    </table>
    <p class="err-links"><a href="404.html">404</a> · <a href="500.html">500</a></p>
  </main>`),
      'css/style.css': `body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eef1f8; font-family: system-ui, sans-serif; }
.karta { width: min(520px, 92vw); background: white; padding: 24px; border-radius: 16px; }
table { width: 100%; border-collapse: collapse; }
th, td { text-align: left; padding: 8px; border-bottom: 1px solid #e2e8f0; }
th { color: #1d4ed8; }
`,
      'js/app.js': `console.log('Tabulka je načtená');
`,
    }),
  };

  P['css-flexbox'] = {
    title: 'CSS flexbox navigace',
    lesson: 'index.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css', 'js'],
    files: Object.assign({}, WEB_ERROR_FILES, {
      'index.html': WEB_SHELL('Flexbox', `  <header class="lista">
    <strong>Kurz</strong>
    <nav>
      <a href="#">Lekce</a>
      <a href="#">Dílna</a>
      <a href="#">Kvíz</a>
    </nav>
  </header>
  <main>
    <h1>Navigace na jednom řádku</h1>
    <p>Flexbox srovná položky a na úzkém displeji je zalomí.</p>
    <p class="err-links"><a href="404.html">404</a> · <a href="500.html">500</a></p>
  </main>`),
      'css/style.css': `body { margin: 0; font-family: system-ui, sans-serif; background: #0f172a; color: #e2e8f0; }
.lista { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; padding: 16px 24px; background: #1e293b; }
nav { display: flex; gap: 12px; flex-wrap: wrap; }
nav a { color: #93c5fd; text-decoration: none; }
main { padding: 32px 24px; max-width: 40rem; }
.err-links a { color: #93c5fd; }
`,
      'js/app.js': `console.log('Flexbox ukázka běží');
`,
    }),
  };

  P['js-podminky'] = {
    title: 'JS podmínky',
    lesson: 'index.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css', 'js'],
    files: Object.assign({}, WEB_ERROR_FILES, {
      'index.html': WEB_SHELL('Podmínky', `  <main class="karta">
    <h1>Kontrola věku</h1>
    <label>Věk <input id="vek" type="number" min="0" value="18" /></label>
    <button id="zkontroluj" type="button">Zkontrolovat</button>
    <p id="vysledek">Zadej věk a klikni.</p>
    <p class="err-links"><a href="404.html">404</a> · <a href="500.html">500</a></p>
  </main>`),
      'css/style.css': `body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f8fafc; font-family: system-ui, sans-serif; }
.karta { width: min(380px, 92vw); background: white; padding: 24px; border-radius: 16px; display: grid; gap: 12px; }
input { font: inherit; padding: 8px; }
button { background: #2563eb; color: white; border: 0; padding: 10px 14px; border-radius: 8px; cursor: pointer; }
`,
      'js/app.js': `const vek = document.getElementById('vek');
const vysledek = document.getElementById('vysledek');

document.getElementById('zkontroluj').addEventListener('click', () => {
  const n = Number(vek.value);
  if (!Number.isFinite(n) || n < 0) {
    vysledek.textContent = 'Zadej platné číslo.';
    return;
  }
  if (n >= 18) {
    vysledek.textContent = 'Vstup povolen.';
  } else {
    vysledek.textContent = 'Ještě nejsi plnoletý.';
  }
});
`,
    }),
  };

  P['js-uloziste'] = {
    title: 'JS localStorage',
    lesson: 'index.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css', 'js'],
    files: Object.assign({}, WEB_ERROR_FILES, {
      'index.html': WEB_SHELL('Úložiště', `  <main class="karta">
    <h1>Zapamatuj jméno</h1>
    <form id="form">
      <input id="jmeno" placeholder="Tvoje jméno" />
      <button type="submit">Uložit</button>
    </form>
    <p id="pozdrav">Zatím nic uložené.</p>
    <p class="err-links"><a href="404.html">404</a> · <a href="500.html">500</a></p>
  </main>`),
      'css/style.css': `body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #eef1f8; font-family: system-ui, sans-serif; }
.karta { width: min(400px, 92vw); background: white; padding: 24px; border-radius: 16px; }
form { display: flex; gap: 8px; }
input { flex: 1; padding: 8px; }
button { background: #2563eb; color: white; border: 0; padding: 8px 12px; border-radius: 8px; cursor: pointer; }
`,
      'js/app.js': `const KLIC = 'lab-jmeno';
const pozdrav = document.getElementById('pozdrav');
const vstup = document.getElementById('jmeno');

function ukaz(jmeno) {
  pozdrav.textContent = jmeno ? 'Ahoj, ' + jmeno + '!' : 'Zatím nic uložené.';
  vstup.value = jmeno || '';
}

ukaz(localStorage.getItem(KLIC) || '');

document.getElementById('form').addEventListener('submit', (e) => {
  e.preventDefault();
  const jmeno = vstup.value.trim();
  if (jmeno) localStorage.setItem(KLIC, jmeno);
  else localStorage.removeItem(KLIC);
  ukaz(jmeno);
});
`,
    }),
  };

  P['react-props'] = {
    title: 'React props',
    lesson: 'index2.html',
    runtime: 'react',
    entry: 'src/main.tsx',
    preview: true,
    folders: ['src', 'src/components'],
    files: {
      'tsconfig.json': REACT_TSCONFIG,
      '404.html': LAB_HTML_404,
      '500.html': LAB_HTML_500,
      'css/errors.css': LAB_CSS_ERRORS,
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head><meta charset="UTF-8" /><title>Props</title></head>
<body>
  <div id="root"></div>
  <script type="module" src="src/main.tsx"></script>
</body>
</html>
`,
      'src/index.css': `body { font-family: sans-serif; padding: 24px; background: #f8fafc; }
article { background: white; padding: 12px 16px; border-radius: 12px; margin: 8px 0; }
`,
      'src/main.tsx': `import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
`,
      'src/components/KurzKarta.tsx': `type Props = { nazev: string; minut: number };

export function KurzKarta({ nazev, minut }: Props) {
  return (
    <article>
      <strong>{nazev}</strong>
      <p>{minut} minut</p>
    </article>
  );
}
`,
      'src/App.tsx': `import { KurzKarta } from './components/KurzKarta';

const KURZY = [
  { nazev: 'HTML', minut: 45 },
  { nazev: 'React', minut: 60 },
  { nazev: 'SQL', minut: 50 },
];

export default function App() {
  return (
    <main>
      <h1>Karty z props</h1>
      {KURZY.map((kurz) => (
        <KurzKarta key={kurz.nazev} nazev={kurz.nazev} minut={kurz.minut} />
      ))}
    </main>
  );
}
`,
    },
  };

  P['react-formular'] = {
    title: 'React formulář',
    lesson: 'index2.html',
    runtime: 'react',
    entry: 'src/main.tsx',
    preview: true,
    folders: ['src'],
    files: {
      'tsconfig.json': REACT_TSCONFIG,
      '404.html': LAB_HTML_404,
      '500.html': LAB_HTML_500,
      'css/errors.css': LAB_CSS_ERRORS,
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head><meta charset="UTF-8" /><title>Formulář</title></head>
<body>
  <div id="root"></div>
  <script type="module" src="src/main.tsx"></script>
</body>
</html>
`,
      'src/index.css': `body { font-family: sans-serif; padding: 24px; }
form { display: flex; gap: 8px; margin-bottom: 16px; }
input { flex: 1; padding: 8px; }
`,
      'src/main.tsx': `import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
`,
      'src/App.tsx': `import { FormEvent, useState } from 'react';

export default function App() {
  const [text, setText] = useState('');
  const [ukoly, setUkoly] = useState<string[]>(['Otevřít laboratoř']);

  function pridat(e: FormEvent) {
    e.preventDefault();
    const dalsi = text.trim();
    if (!dalsi) return;
    setUkoly((predchozi) => [...predchozi, dalsi]);
    setText('');
  }

  return (
    <main>
      <h1>Nový úkol</h1>
      <form onSubmit={pridat}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Text úkolu" />
        <button type="submit">Přidat</button>
      </form>
      <ul>
        {ukoly.map((ukol) => <li key={ukol}>{ukol}</li>)}
      </ul>
    </main>
  );
}
`,
    },
  };

  P['node-moduly'] = {
    title: 'Node vlastní modul',
    lesson: 'index3.html',
    runtime: 'node',
    entry: 'index.js',
    preview: false,
    folders: ['lib'],
    files: {
      'lib/pozdrav.js': `function pozdrav(jmeno) {
  const ciste = String(jmeno || '').trim() || 'světe';
  return 'Ahoj, ' + ciste + '!';
}

module.exports = { pozdrav };
`,
      'index.js': `const { pozdrav } = require('./lib/pozdrav');

console.log(pozdrav('Anna'));
console.log(pozdrav(''));
`,
    },
  };

  P['express-filtr'] = {
    title: 'Express filtr a detail',
    lesson: 'index3.html',
    runtime: 'express',
    entry: 'server.js',
    preview: false,
    server: true,
    probe: '/todos?hotovo=1',
    folders: [],
    files: {
      'server.js': `const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const todos = [
  { id: 1, text: 'Naučit query', hotovo: false },
  { id: 2, text: 'Vrátit detail', hotovo: true },
  { id: 3, text: 'Ošetřit 404', hotovo: false },
];

app.get('/todos', (req, res) => {
  const hotovo = req.query.hotovo;
  if (hotovo === '1' || hotovo === '0') {
    const flag = hotovo === '1';
    return res.json(todos.filter((t) => t.hotovo === flag));
  }
  res.json(todos);
});

app.get('/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ chyba: 'id musí být číslo' });
  const todo = todos.find((t) => t.id === id);
  if (!todo) return res.status(404).json({ chyba: 'Nenalezeno' });
  res.json(todo);
});

app.get('/demo/500', (req, res, next) => {
  next(new Error('Ukázka interní chyby'));
});

app.use((req, res) => {
  res.status(404).json({ chyba: 'Nenalezeno' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ chyba: 'Interní chyba' });
});

app.listen(PORT, () => console.log('Filtr API na portu ' + PORT));
`,
    },
  };

  P['ts-interface'] = {
    title: 'TypeScript interface',
    lesson: 'index4.html',
    runtime: 'ts',
    entry: 'src/index.ts',
    preview: false,
    folders: ['src'],
    files: {
      'tsconfig.json': TS_LAB,
      'src/index.ts': `interface Uzivatel {
  jmeno: string;
  role: 'student' | 'lektor';
}

function popis(u: Uzivatel): string {
  return u.jmeno + ' · ' + u.role;
}

const lide: Uzivatel[] = [
  { jmeno: 'Anna', role: 'student' },
  { jmeno: 'Petr', role: 'lektor' },
];

lide.forEach((u) => console.log(popis(u)));
`,
    },
  };

  P['ts-async'] = {
    title: 'TypeScript async',
    lesson: 'index4.html',
    runtime: 'ts',
    entry: 'src/index.ts',
    preview: false,
    folders: ['src'],
    files: {
      'tsconfig.json': TS_LAB,
      'src/index.ts': `function pockej(ms: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve('hotovo za ' + ms + ' ms'), ms);
  });
}

async function main(): Promise<void> {
  console.log('start');
  const vysledek = await pockej(40);
  console.log(vysledek);
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
`,
    },
  };

  P['sql-where'] = {
    title: 'SQL WHERE a LIKE',
    lesson: 'index5.html',
    runtime: 'sql',
    entry: 'queries/where.sql',
    preview: true,
    folders: ['db', 'queries'],
    files: {
      'db/schema.sql': `CREATE TABLE todos (
  id INTEGER PRIMARY KEY,
  text TEXT NOT NULL,
  hotovo INTEGER NOT NULL DEFAULT 0
);
`,
      'db/seed.sql': `INSERT INTO todos (id, text, hotovo) VALUES
  (1, 'Naučit SELECT', 1),
  (2, 'Napsat API', 0),
  (3, 'Naučit JOIN', 0),
  (4, 'Otestovat LIKE', 1);
`,
      'queries/where.sql': `SELECT id, text, hotovo
FROM todos
WHERE hotovo = 0
  AND text LIKE '%API%'
ORDER BY id;
`,
      'queries/otevrene.sql': `SELECT id, text
FROM todos
WHERE hotovo = 0
ORDER BY id;
`,
    },
  };

  P['sql-zapis'] = {
    title: 'SQL INSERT UPDATE DELETE',
    lesson: 'index5.html',
    runtime: 'sql',
    entry: 'queries/zapis.sql',
    preview: true,
    folders: ['db', 'queries'],
    files: {
      'db/schema.sql': `CREATE TABLE todos (
  id INTEGER PRIMARY KEY,
  text TEXT NOT NULL,
  hotovo INTEGER NOT NULL DEFAULT 0
);
`,
      'db/seed.sql': `INSERT INTO todos (id, text, hotovo) VALUES
  (1, 'Starý úkol', 0),
  (2, 'Smazat později', 0);
`,
      'queries/zapis.sql': `INSERT INTO todos (id, text, hotovo) VALUES (3, 'Nový úkol', 0);
UPDATE todos SET hotovo = 1 WHERE id = 1;
DELETE FROM todos WHERE id = 2;
SELECT id, text, hotovo FROM todos ORDER BY id;
`,
    },
  };

  P['nest-query'] = {
    title: 'Nest query filtr',
    lesson: 'index6.html',
    runtime: 'nest',
    entry: 'src/main.ts',
    preview: false,
    server: true,
    folders: P['nest-hello'].folders.slice(),
    files: Object.assign({}, P['nest-hello'].files, {
      'src/todos/todos.service.ts': `import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo } from './todo.entity';

@Injectable()
export class TodosService implements OnModuleInit {
  constructor(@InjectRepository(Todo) private readonly todos: Repository<Todo>) {}

  async onModuleInit() {
    const count = await this.todos.count();
    if (count === 0) {
      await this.todos.save([
        this.todos.create({ text: 'Filtrovat query', hotovo: false }),
        this.todos.create({ text: 'Hotový úkol', hotovo: true }),
      ]);
    }
  }

  findAll(hotovo?: string) {
    if (hotovo === 'true' || hotovo === 'false') {
      return this.todos.find({ where: { hotovo: hotovo === 'true' }, order: { id: 'ASC' } });
    }
    return this.todos.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number) {
    const todo = await this.todos.findOne({ where: { id } });
    if (!todo) throw new NotFoundException('Nenalezeno');
    return todo;
  }

  create(dto: CreateTodoDto) {
    return this.todos.save(this.todos.create({ text: dto.text.trim(), hotovo: false }));
  }

  async update(id: number, dto: UpdateTodoDto) {
    const todo = await this.findOne(id);
    if (dto.text !== undefined) todo.text = dto.text.trim();
    if (dto.hotovo !== undefined) todo.hotovo = dto.hotovo;
    return this.todos.save(todo);
  }

  async remove(id: number) {
    const todo = await this.findOne(id);
    await this.todos.remove(todo);
  }
}
`,
      'src/todos/todos.controller.ts': `import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { TodosService } from './todos.service';

@Controller('todos')
export class TodosController {
  constructor(private readonly todos: TodosService) {}

  @Get()
  findAll(@Query('hotovo') hotovo?: string) {
    return this.todos.findAll(hotovo);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.todos.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateTodoDto) {
    return this.todos.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTodoDto) {
    return this.todos.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.todos.remove(id);
  }
}
`,
      'src/app.controller.ts': `import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  root() {
    return {
      zprava: 'Nest filtr běží',
      routy: ['GET /todos', 'GET /todos?hotovo=true', 'GET /todos/:id', 'GET /demo/500'],
    };
  }

  @Get('demo/500')
  demo500() {
    throw new Error('Ukázka interní chyby');
  }
}
`,
    }),
  };

  P['nest-parametr'] = {
    title: 'Nest parametr a 404',
    lesson: 'index6.html',
    runtime: 'nest',
    entry: 'src/main.ts',
    preview: false,
    server: true,
    probe: '/todos/1',
    folders: P['nest-hello'].folders.slice(),
    files: Object.assign({}, P['nest-hello'].files, {
      'src/app.controller.ts': `import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  root() {
    return {
      zprava: 'Zkus GET /todos/1 a GET /todos/99',
      routy: ['GET /todos/1', 'GET /todos/99', 'GET /demo/500'],
    };
  }

  @Get('demo/500')
  demo500() {
    throw new Error('Ukázka interní chyby');
  }
}
`,
    }),
  };

  P['docker-ukazka'] = {
    title: 'Dockerfile ukázka',
    lesson: 'index7.html',
    runtime: 'node',
    entry: 'check.js',
    preview: false,
    folders: ['app'],
    files: {
      'README.txt': 'Hotová ukázka Dockerfile. Spustit jen zkontroluje soubory, image nestaví.\n',
      'Dockerfile': `FROM node:20
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 3000
CMD ["node", "app/server.js"]
`,
      '.dockerignore': `node_modules
.env
`,
      'package.json': P['docker-image'].files['package.json'],
      'package-lock.json': P['docker-image'].files['package-lock.json'],
      'app/server.js': P['docker-image'].files['app/server.js'],
      'check.js': P['docker-image'].files['check.js'],
    },
  };

  P['compose-ukazka'] = {
    title: 'Compose ukázka',
    lesson: 'index7.html',
    runtime: 'node',
    entry: 'check.js',
    preview: false,
    folders: ['compose'],
    files: {
      'README.txt': 'Hotový compose soubor se službami api a db.\n',
      'compose/docker-compose.yml': `services:
  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      DB_HOST: db
    depends_on:
      - db
  db:
    image: postgres:16
    volumes:
      - data:/var/lib/postgresql/data
volumes:
  data:
`,
      'check.js': P['docker-compose'].files['check.js'],
    },
  };

  P['ci-ukazka'] = {
    title: 'GitHub Actions ukázka',
    lesson: 'index7.html',
    runtime: 'node',
    entry: 'check.js',
    preview: false,
    folders: ['.github', '.github/workflows'],
    files: {
      'README.txt': 'Hotový CI workflow: push, pull request, Node 20, npm ci, npm test.\n',
      'package.json': P['ci-workflow'].files['package.json'],
      '.github/workflows/ci.yml': `name: CI
on:
  push:
  pull_request:
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm test
`,
      'check.js': P['ci-workflow'].files['check.js'],
    },
  };

  P['nginx-ukazka'] = {
    title: 'nginx ukázka',
    lesson: 'index7.html',
    runtime: 'node',
    entry: 'check.js',
    preview: false,
    folders: ['nginx'],
    files: {
      'README.txt': 'Hotový reverse proxy na službu api:3000.\n',
      'nginx/default.conf': `server {
  listen 80;
  location / {
    proxy_pass http://api:3000;
    proxy_set_header Host $host;
  }
}
`,
      'check.js': P['nginx-proxy'].files['check.js'],
    },
  };

  P['cs-metody'] = {
    title: 'C# metody',
    lesson: 'index10.html',
    runtime: 'dotnet',
    entry: 'Metody.csproj',
    preview: false,
    files: {
      'Metody.csproj': CS_CONSOLE,
      'Program.cs': `static int Soucet(int a, int b) => a + b;

static string Pozdrav(string jmeno)
{
    var ciste = string.IsNullOrWhiteSpace(jmeno) ? "světe" : jmeno.Trim();
    return "Ahoj, " + ciste + "!";
}

Console.WriteLine(Pozdrav("Anna"));
Console.WriteLine("2 + 3 = " + Soucet(2, 3));
`,
    },
  };

  P['cs-linq'] = {
    title: 'C# LINQ filtr',
    lesson: 'index10.html',
    runtime: 'dotnet',
    entry: 'Linq.csproj',
    preview: false,
    folders: ['Models'],
    files: {
      'Linq.csproj': CS_CONSOLE,
      'Models/Todo.cs': `record Todo(int Id, string Text, bool Done);
`,
      'Program.cs': `var ukoly = new List<Todo>
{
    new(1, "Naučit List", true),
    new(2, "Filtrovat LINQ", false),
    new(3, "Vypsat otevřené", false),
};

var otevrene = ukoly.Where(u => !u.Done).Select(u => u.Text);

foreach (var text in otevrene)
{
    Console.WriteLine(text);
}

Console.WriteLine("Počet: " + otevrene.Count());
`,
    },
  };

  P['aspnet-detail'] = {
    title: 'ASP.NET detail úkolu',
    lesson: 'index10.html',
    runtime: 'aspnet',
    entry: 'DetailApi.csproj',
    preview: false,
    server: true,
    probe: '/todos/1',
    files: {
      'DetailApi.csproj': CS_WEB,
      'Program.cs': `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

var todos = new[]
{
    new { id = 1, text = "Vrátit detail", done = false },
    new { id = 2, text = "Ošetřit 404", done = true },
};

app.MapGet("/health", () => Results.Json(new { ok = true }));

app.MapGet("/todos", () => Results.Json(todos));

app.MapGet("/todos/{id:int}", (int id) =>
{
    var todo = todos.FirstOrDefault(t => t.id == id);
    return todo is null
        ? Results.Json(new { chyba = "Nenalezeno" }, statusCode: StatusCodes.Status404NotFound)
        : Results.Json(todo);
});

app.MapGet("/demo/500", () =>
    Results.Json(new { chyba = "Interní chyba" }, statusCode: StatusCodes.Status500InternalServerError));

app.MapFallback(() => Results.Json(new { chyba = "Nenalezeno" }, statusCode: StatusCodes.Status404NotFound));

app.Run();
`,
    },
  };

  P['wc-pozdrav'] = {
    title: 'První Custom Element',
    lesson: 'index11.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css', 'js'],
    files: Object.assign({}, WEB_ERROR_FILES, {
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <title>kurz-pozdrav</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <h1>Web Component</h1>
  <kurz-pozdrav jmeno="kurz"></kurz-pozdrav>
  <p class="err-links"><a href="404.html">Ukázka 404</a> · <a href="500.html">Ukázka 500</a></p>
  <script src="js/app.js"></script>
</body>
</html>
`,
      'css/style.css': `body { font-family: system-ui, sans-serif; padding: 24px; background: #f0fdfa; color: #134e4a; }
kurz-pozdrav { display: block; font-size: 1.4rem; font-weight: 700; }
`,
      'js/app.js': `class KurzPozdrav extends HTMLElement {
  connectedCallback() {
    // Doplň: přečti atribut jmeno a vypiš Ahoj, …
    this.textContent = 'Doplň pozdrav';
  }
}

// Doplň: customElements.define('kurz-pozdrav', KurzPozdrav);
`,
    }),
  };

  P['wc-atributy'] = {
    title: 'Atributy komponenty',
    lesson: 'index11.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css', 'js'],
    files: Object.assign({}, WEB_ERROR_FILES, {
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <title>Atributy</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <kurz-pozdrav id="pozdrav" jmeno="Anna"></kurz-pozdrav>
  <p><button type="button" id="prepni">Změnit jméno</button></p>
  <script src="js/app.js"></script>
</body>
</html>
`,
      'css/style.css': `body { font-family: system-ui, sans-serif; padding: 24px; }
kurz-pozdrav { display: block; font-size: 1.3rem; margin-bottom: 12px; }
button { padding: 8px 12px; }
`,
      'js/app.js': `class KurzPozdrav extends HTMLElement {
  // Doplň observedAttributes, ať hlídá 'jmeno'

  connectedCallback() {
    this.vykresli();
  }

  attributeChangedCallback() {
    this.vykresli();
  }

  vykresli() {
    this.textContent = 'Ahoj, ' + (this.getAttribute('jmeno') || 'světe');
  }
}

customElements.define('kurz-pozdrav', KurzPozdrav);

document.getElementById('prepni')?.addEventListener('click', () => {
  const el = document.getElementById('pozdrav');
  const dalsi = el.getAttribute('jmeno') === 'Anna' ? 'Petr' : 'Anna';
  el.setAttribute('jmeno', dalsi);
});
`,
    }),
  };

  P['wc-shadow'] = {
    title: 'Shadow DOM štítek',
    lesson: 'index11.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css', 'js'],
    files: Object.assign({}, WEB_ERROR_FILES, {
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <title>Shadow DOM</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <p><span>span na stránce</span></p>
  <kurz-stitek>kurz 2027</kurz-stitek>
  <script src="js/app.js"></script>
</body>
</html>
`,
      'css/style.css': `body { font-family: system-ui, sans-serif; padding: 24px; }
span { color: crimson; font-weight: 700; }
`,
      'js/app.js': `class KurzStitek extends HTMLElement {
  connectedCallback() {
    // Doplň: attachShadow({ mode: 'open' }), styl pro vnitřní span a <slot>
    this.textContent = this.textContent;
  }
}

customElements.define('kurz-stitek', KurzStitek);
`,
    }),
  };

  P['wc-slot'] = {
    title: 'Karta se sloty',
    lesson: 'index11.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css', 'js'],
    files: Object.assign({}, WEB_ERROR_FILES, {
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <title>Sloty</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <kurz-karta>
    <span slot="nadpis">Lekce 11</span>
    Web Components skládají vlastní HTML značky.
  </kurz-karta>
  <script src="js/app.js"></script>
</body>
</html>
`,
      'css/style.css': `body { font-family: system-ui, sans-serif; padding: 24px; background: #f8fafc; }
`,
      'js/app.js': `class KurzKarta extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = \`
      <style>
        article { padding: 16px; border: 1px solid #99f6e4; border-radius: 12px; background: #f0fdfa; }
        h3 { margin: 0 0 8px; }
      </style>
      <article>
        <!-- Doplň slot name="nadpis" a výchozí slot -->
        <h3>Nadpis</h3>
        <p>Text</p>
      </article>
    \`;
  }
}

customElements.define('kurz-karta', KurzKarta);
`,
    }),
  };

  P['wc-udalost'] = {
    title: 'Počítadlo s událostí',
    lesson: 'index11.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css', 'js'],
    files: Object.assign({}, WEB_ERROR_FILES, {
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <title>Událost</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <kurz-pocitadlo></kurz-pocitadlo>
  <p id="stav">Zatím 0</p>
  <script src="js/app.js"></script>
</body>
</html>
`,
      'css/style.css': `body { font-family: system-ui, sans-serif; padding: 24px; }
`,
      'js/app.js': `class KurzPocitadlo extends HTMLElement {
  pocet = 0;

  connectedCallback() {
    if (this.shadowRoot) return;
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = '<button type="button">Klikni</button>';
    root.querySelector('button').addEventListener('click', () => {
      this.pocet += 1;
      // Doplň: dispatchEvent CustomEvent 'kurz-klik' s bubbles, composed a detail.pocet
      console.log('pocet', this.pocet);
    });
  }
}

customElements.define('kurz-pocitadlo', KurzPocitadlo);

document.querySelector('kurz-pocitadlo')?.addEventListener('kurz-klik', (e) => {
  document.getElementById('stav').textContent = 'Počet: ' + e.detail.pocet;
});
`,
    }),
  };

  P['wc-karta'] = {
    title: 'Složená karta kurzu',
    lesson: 'index11.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css', 'js'],
    files: Object.assign({}, WEB_ERROR_FILES, {
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <title>Karta kurzu</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <h1>Vyber lekci</h1>
  <kurz-karta lekce="HTML">
    <span slot="nadpis">Lekce 1</span>
    Značky, formuláře a první stránka.
  </kurz-karta>
  <kurz-karta lekce="Web Components">
    <span slot="nadpis">Lekce 11</span>
    Vlastní elementy a Shadow DOM.
  </kurz-karta>
  <p id="vyber">Zatím nic</p>
  <p class="err-links"><a href="404.html">Ukázka 404</a> · <a href="500.html">Ukázka 500</a></p>
  <script src="js/app.js"></script>
</body>
</html>
`,
      'css/style.css': `body { font-family: system-ui, sans-serif; padding: 24px; background: #f8fafc; color: #0f172a; }
kurz-karta { display: block; margin: 12px 0; max-width: 420px; }
`,
      'js/app.js': `class KurzKarta extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = \`
      <style>
        article { padding: 16px; border-radius: 14px; border: 1px solid #cbd5e1; background: white; }
        h3 { margin: 0 0 8px; }
        button { margin-top: 10px; padding: 8px 12px; }
      </style>
      <article>
        <h3><slot name="nadpis">Lekce</slot></h3>
        <p><slot></slot></p>
        <button type="button">Vybrat</button>
      </article>
    \`;
    root.querySelector('button').addEventListener('click', () => {
      // Doplň CustomEvent 'kurz-vyber' s detail.lekce z atributu lekce
      console.log(this.getAttribute('lekce'));
    });
  }
}

customElements.define('kurz-karta', KurzKarta);

document.addEventListener('kurz-vyber', (e) => {
  document.getElementById('vyber').textContent = 'Vybráno: ' + e.detail.lekce;
});
`,
    }),
  };

  const WC_TSCONFIG = `{
  "compilerOptions": {
    "target": "ES2021",
    "module": "ESNext",
    "strict": true,
    "lib": ["DOM", "ES2021"]
  }
}
`;

  P['wc-ts-pozdrav'] = {
    title: 'TypeScript Custom Element',
    lesson: 'index11.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css', 'src'],
    files: Object.assign({}, WEB_ERROR_FILES, {
      'tsconfig.json': WC_TSCONFIG,
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <title>kurz-pozdrav TS</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <h1>Web Component v TypeScriptu</h1>
  <kurz-pozdrav jmeno="kurz"></kurz-pozdrav>
  <p class="err-links"><a href="404.html">Ukázka 404</a> · <a href="500.html">Ukázka 500</a></p>
  <script src="src/pozdrav.ts"></script>
</body>
</html>
`,
      'css/style.css': `body { font-family: system-ui, sans-serif; padding: 24px; background: #eff6ff; color: #1e3a8a; }
kurz-pozdrav { display: block; font-size: 1.4rem; font-weight: 700; }
`,
      'src/pozdrav.ts': `class KurzPozdrav extends HTMLElement {
  connectedCallback(): void {
    // Doplň: přečti atribut jmeno a vypiš Ahoj, …
    this.textContent = 'Doplň pozdrav';
  }
}

// Doplň: customElements.define('kurz-pozdrav', KurzPozdrav);
`,
    }),
  };

  P['wc-ts-stitek'] = {
    title: 'TypeScript Shadow DOM',
    lesson: 'index11.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css', 'src'],
    files: Object.assign({}, WEB_ERROR_FILES, {
      'tsconfig.json': WC_TSCONFIG,
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <title>kurz-stitek TS</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <p><span>span na stránce</span></p>
  <kurz-stitek>kurz 2027</kurz-stitek>
  <script src="src/stitek.ts"></script>
</body>
</html>
`,
      'css/style.css': `body { font-family: system-ui, sans-serif; padding: 24px; }
span { color: crimson; font-weight: 700; }
`,
      'src/stitek.ts': `class KurzStitek extends HTMLElement {
  connectedCallback(): void {
    if (this.shadowRoot) return;
    // Doplň: attachShadow, styl pro vnitřní span a <slot>
    this.textContent = this.textContent;
  }
}

customElements.define('kurz-stitek', KurzStitek);
`,
    }),
  };

  P['wc-ts-udalost'] = {
    title: 'TypeScript CustomEvent',
    lesson: 'index11.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css', 'src'],
    files: Object.assign({}, WEB_ERROR_FILES, {
      'tsconfig.json': WC_TSCONFIG,
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <title>Událost TS</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <kurz-pocitadlo></kurz-pocitadlo>
  <p id="stav">Zatím 0</p>
  <script src="src/pocitadlo.ts"></script>
</body>
</html>
`,
      'css/style.css': `body { font-family: system-ui, sans-serif; padding: 24px; }
`,
      'src/pocitadlo.ts': `type KlikDetail = { pocet: number };

class KurzPocitadlo extends HTMLElement {
  pocet = 0;

  connectedCallback(): void {
    if (this.shadowRoot) return;
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = '<button type="button">Klikni</button>';
    const btn = root.querySelector('button');
    btn?.addEventListener('click', () => {
      this.pocet += 1;
      // Doplň: CustomEvent<KlikDetail> 'kurz-klik' s bubbles, composed a detail.pocet
      console.log('pocet', this.pocet);
    });
  }
}

customElements.define('kurz-pocitadlo', KurzPocitadlo);

document.querySelector('kurz-pocitadlo')?.addEventListener('kurz-klik', (e) => {
  const detail = (e as CustomEvent<KlikDetail>).detail;
  const stav = document.getElementById('stav');
  if (stav) stav.textContent = 'Počet: ' + detail.pocet;
});
`,
    }),
  };

  P['wc-ts-karta'] = {
    title: 'TypeScript karta kurzu',
    lesson: 'index11.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css', 'src'],
    files: Object.assign({}, WEB_ERROR_FILES, {
      'tsconfig.json': WC_TSCONFIG,
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <title>Karta TS</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <h1>Vyber lekci</h1>
  <kurz-karta lekce="TypeScript">
    <span slot="nadpis">Lekce 4</span>
    Typy hlídají kód při psaní.
  </kurz-karta>
  <kurz-karta lekce="Web Components">
    <span slot="nadpis">Lekce 11</span>
    Vlastní elementy a Shadow DOM.
  </kurz-karta>
  <p id="vyber">Zatím nic</p>
  <script src="src/karta.ts"></script>
</body>
</html>
`,
      'css/style.css': `body { font-family: system-ui, sans-serif; padding: 24px; background: #f8fafc; color: #0f172a; }
kurz-karta { display: block; margin: 12px 0; max-width: 420px; }
`,
      'src/karta.ts': `type VyberDetail = { lekce: string };

class KurzKarta extends HTMLElement {
  connectedCallback(): void {
    if (this.shadowRoot) return;
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = \`
      <style>
        article { padding: 16px; border-radius: 14px; border: 1px solid #cbd5e1; background: white; }
        h3 { margin: 0 0 8px; }
        button { margin-top: 10px; padding: 8px 12px; }
      </style>
      <article>
        <h3><slot name="nadpis">Lekce</slot></h3>
        <p><slot></slot></p>
        <button type="button">Vybrat</button>
      </article>
    \`;
    root.querySelector('button')?.addEventListener('click', () => {
      const lekce = this.getAttribute('lekce') ?? '';
      // Doplň CustomEvent<VyberDetail> 'kurz-vyber' s detail.lekce
      console.log(lekce);
    });
  }
}

customElements.define('kurz-karta', KurzKarta);

document.addEventListener('kurz-vyber', (e) => {
  const detail = (e as CustomEvent<VyberDetail>).detail;
  const vyber = document.getElementById('vyber');
  if (vyber) vyber.textContent = 'Vybráno: ' + detail.lekce;
});
`,
    }),
  };

  global.CourseProjects = P;
})(window);
