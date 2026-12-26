/* Startovní projekty laboratoře — složky + soubory pro každou lekci */
(function (global) {
  const P = {};

  P['html-karta'] = {
    title: 'HTML karta',
    lesson: 'index.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css', 'js'],
    files: {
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
`,
      'js/app.js': `console.log('Karta je načtená');
`,
    },
  };

  P['css-tlacitko'] = {
    title: 'CSS tlačítko',
    lesson: 'index.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css'],
    files: {
      'index.html': `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <title>Tlačítko</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <button class="btn">Klikni</button>
</body>
</html>
`,
      'css/style.css': `body {
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #0f172a;
  margin: 0;
}
.btn {
  /* Úkol: barva, padding, radius, hover */
  font-size: 18px;
}
.btn:hover {
}
`,
    },
  };

  P['js-pocitadlo'] = {
    title: 'JS počítadlo',
    lesson: 'index.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css', 'js'],
    files: {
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
    <button id="plus">+1</button>
  </section>
  <script src="js/app.js"></script>
</body>
</html>
`,
      'css/style.css': `body { font-family: sans-serif; display: grid; place-items: center; min-height: 100vh; margin: 0; background: #eef2ff; }
.box { background: white; padding: 24px 28px; border-radius: 14px; }
button { font-size: 18px; padding: 8px 16px; }
`,
      'js/app.js': `const stav = document.getElementById('stav');
const plus = document.getElementById('plus');
let n = 0;

plus.addEventListener('click', () => {
  // Úkol: zvyš n a zapiš ho do #stav
});
`,
    },
  };

  P['vizitka'] = {
    title: 'Vizitka — projekt',
    lesson: 'index.html',
    runtime: 'web',
    entry: 'index.html',
    preview: true,
    folders: ['css', 'js', 'img'],
    files: {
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
    <button id="kontakt">Kontakt</button>
    <p id="email" hidden>jan@example.cz</p>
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
@media (max-width: 480px) {
  .vizitka { padding: 20px; }
}
`,
      'js/script.js': `document.getElementById('kontakt').addEventListener('click', () => {
  document.getElementById('email').hidden = false;
});
`,
      'img/README.txt': 'Sem můžeš později přidat fotku. Teď stačí textová vizitka.\n',
    },
  };

  P['react-komponenta'] = {
    title: 'React komponenta',
    lesson: 'index2.html',
    runtime: 'react',
    entry: 'src/main.tsx',
    preview: true,
    folders: ['src', 'src/components'],
    files: {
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
  // Úkol: vrať odstavec Ahoj, {jmeno}!
  return <p>…</p>;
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
  res.json({ zprava: 'Lab API běží', routy: ['GET /todos', 'POST /todos'] });
});
app.use('/todos', todosRouter);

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

app.get('/todos', (req, res) => {
  const rows = db.prepare('SELECT id, text, hotovo FROM todos ORDER BY id').all();
  res.json(rows.map(toTodo));
});

app.post('/todos', (req, res) => {
  const text = String(req.body?.text || '').trim();
  if (!text) return res.status(400).json({ chyba: 'Pole text je povinné' });
  const info = db.prepare('INSERT INTO todos (text) VALUES (?)').run(text);
  const row = db.prepare('SELECT id, text, hotovo FROM todos WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json(toTodo(row));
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

const ukol: Todo = { id: 1, text: 'Doplnit typy', hotovo: false };
console.log(popis(ukol));

// Úkol: vytvoř pole Todo[] a vypiš všechny popisy.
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
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  const port = Number(process.env.PORT || 3001);
  await app.listen(port);
  console.log('Nest běží na portu ' + port);
}

bootstrap();
`,
      'src/app.module.ts': `import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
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

  global.CourseProjects = P;
})(window);
