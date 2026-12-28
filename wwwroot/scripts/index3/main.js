  function nodeHelloRun() {
    const name = (document.getElementById('node-name')?.value || 'světe').trim() || 'světe';
    const out = document.getElementById('node-hello-out');
    if (out) out.textContent = '$ node hello.js ' + name + '\nAhoj, ' + name + '!\nBěžím v Node, ne v prohlížeči.';
  }

  const STATUS_MAP = {
    200: ['200 OK — seznam úkolů', '[\n  { "id": 1, "text": "Nakoupit" }\n]'],
    201: ['201 Created — úkol vznikl', '{ "id": 4, "text": "Nový úkol" }'],
    400: ['400 Bad Request — chybí text', '{ "chyba": "Pole text je povinné" }'],
    404: ['404 Not Found — úkol neexistuje', '{ "chyba": "Nenalezeno" }'],
    500: ['500 — chyba na serveru', '{ "chyba": "Interní chyba" }'],
  };
  function statusPick(code) {
    const row = STATUS_MAP[code];
    const msg = document.getElementById('status-msg');
    const body = document.getElementById('status-body');
    if (msg) msg.textContent = row[0];
    if (body) body.textContent = row[1];
  }

  function routeDemo(kind) {
    const where = document.getElementById('route-where');
    const out = document.getElementById('route-out');
    if (kind === 'params') {
      if (where) where.textContent = 'req.params.id → "7"';
      if (out) out.textContent = '{ "id": 7 }';
    } else if (kind === 'query') {
      if (where) where.textContent = 'req.query.hotovo → "true"';
      if (out) out.textContent = '{ "filtr": "true" }';
    } else {
      if (where) where.textContent = 'req.body → JSON z POST';
      if (out) out.textContent = '{ "text": "Nakoupit" }';
    }
  }

  let apiTodos = [
    { id: 1, text: 'Naučit Node', hotovo: false },
    { id: 2, text: 'Napsat REST', hotovo: true },
  ];
  function apiRender(log) {
    const list = document.getElementById('api-list');
    const logEl = document.getElementById('api-log');
    if (logEl && log) logEl.textContent = log;
    if (!list) return;
    list.innerHTML = '';
    apiTodos.forEach((t) => {
      const li = document.createElement('li');
      li.style.cssText = 'display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px solid var(--c-preview-border);font-size:.8rem;';
      li.innerHTML = '<span>' + (t.hotovo ? '✅ ' : '⬜ ') + escapeHtml(t.text) + '</span>';
      const wrap = document.createElement('span');
      const tog = document.createElement('button');
      tog.className = 'demo-btn-sm';
      tog.textContent = 'PATCH';
      tog.onclick = () => apiPatch(t.id);
      const del = document.createElement('button');
      del.className = 'demo-btn-sm';
      del.textContent = 'DELETE';
      del.onclick = () => apiDelete(t.id);
      wrap.append(tog, del);
      li.appendChild(wrap);
      list.appendChild(li);
    });
  }
  function apiPost() {
    const input = document.getElementById('api-text');
    const text = input?.value.trim();
    if (!text) {
      apiRender('400 POST /todos — chybí text');
      return;
    }
    const todo = { id: Date.now(), text, hotovo: false };
    apiTodos.push(todo);
    if (input) input.value = '';
    apiRender('201 POST /todos\n' + JSON.stringify(todo, null, 2));
  }
  function apiPatch(id) {
    apiTodos = apiTodos.map((t) => t.id === id ? { ...t, hotovo: !t.hotovo } : t);
    apiRender('200 PATCH /todos/' + id);
  }
  function apiDelete(id) {
    apiTodos = apiTodos.filter((t) => t.id !== id);
    apiRender('204 DELETE /todos/' + id);
  }
  function escapeHtml(text) {
    const d = document.createElement('div');
    d.textContent = text;
    return d.innerHTML;
  }

  let sqlRows = [
    { id: 1, text: 'Naučit SQL', hotovo: 0 },
    { id: 2, text: 'Napsat API', hotovo: 1 },
  ];
  let sqlNext = 3;
  function sqlPaint(msg) {
    const table = document.getElementById('sql-table');
    const el = document.getElementById('sql-msg');
    if (el) el.textContent = msg;
    if (!table) return;
    table.innerHTML = '<thead><tr><th>id</th><th>text</th><th>hotovo</th></tr></thead>';
    const tb = document.createElement('tbody');
    sqlRows.forEach((r) => {
      const tr = document.createElement('tr');
      tr.innerHTML = '<td>' + r.id + '</td><td>' + escapeHtml(r.text) + '</td><td>' + r.hotovo + '</td>';
      tb.appendChild(tr);
    });
    table.appendChild(tb);
  }
  function sqlPlay(cmd) {
    if (cmd === 'select') sqlPaint('SELECT id, text, hotovo FROM todos');
    if (cmd === 'insert') {
      sqlRows.push({ id: sqlNext++, text: 'Nový řádek', hotovo: 0 });
      sqlPaint("INSERT INTO todos (text) VALUES ('Nový řádek')");
    }
    if (cmd === 'update') {
      if (sqlRows[0]) sqlRows[0].hotovo = 1;
      sqlPaint('UPDATE todos SET hotovo = 1 WHERE id = 1');
    }
    if (cmd === 'delete') {
      sqlRows = sqlRows.filter((r) => r.id !== 2);
      sqlPaint('DELETE FROM todos WHERE id = 2');
    }
    if (cmd === 'reset') {
      sqlRows = [
        { id: 1, text: 'Naučit SQL', hotovo: 0 },
        { id: 2, text: 'Napsat API', hotovo: 1 },
      ];
      sqlNext = 3;
      sqlPaint('Reset tabulky');
    }
  }

  function asyncFileRun() {
    const msg = document.getElementById('async-file-msg');
    const out = document.getElementById('async-file-out');
    if (msg) msg.textContent = 'čekám na disk…';
    if (out) out.textContent = 'Promise pending';
    setTimeout(() => {
      if (msg) msg.textContent = 'hotovo — JSON přečtený';
      if (out) out.textContent = '{\n  "ukoly": 2\n}';
    }, 600);
  }
  function loopRun() {
    const out = document.getElementById('loop-out');
    if (!out) return;
    out.textContent = '1 start';
    setTimeout(() => {
      out.textContent += '\n4 konec\n2 promise\n3 timeout';
    }, 200);
  }
  const PAGE_TODOS = [
    { id: 1, text: 'Naučit Node' },
    { id: 2, text: 'Napsat REST' },
    { id: 3, text: 'Připojit SQLite' },
    { id: 4, text: 'Stránkovat seznam' },
    { id: 5, text: 'Zavolat fetch' },
  ];
  function pagePick(page) {
    const limit = 2;
    const start = (page - 1) * limit;
    const data = PAGE_TODOS.slice(start, start + limit);
    const msg = document.getElementById('page-msg');
    const out = document.getElementById('page-out');
    if (msg) msg.textContent = 'GET /todos?page=' + page + '&limit=2';
    if (out) out.textContent = JSON.stringify({ page, limit, data }, null, 2);
  }

  Object.assign(window, {
    nodeHelloRun, statusPick, routeDemo, apiPost, sqlPlay,
    asyncFileRun, loopRun, pagePick, quiz,
  });
  document.addEventListener('DOMContentLoaded', () => {
    apiRender('GET /todos');
    sqlPaint('SELECT * FROM todos');
    statusPick(200);
    pagePick(1);
  });
