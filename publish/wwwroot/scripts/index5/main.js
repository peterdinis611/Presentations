  const JOIN_USERS = [
    { id: 1, jmeno: 'Anna' },
    { id: 2, jmeno: 'Petr' },
    { id: 3, jmeno: 'Eva' },
  ];
  const JOIN_TODOS = [
    { id: 1, user_id: 1, text: 'Nakoupit' },
    { id: 2, user_id: 1, text: 'Naučit JOIN' },
    { id: 3, user_id: 2, text: 'Napsat API' },
  ];

  function paintTable(el, headers, rows) {
    if (!el) return;
    el.innerHTML = '<thead><tr>' + headers.map((h) => '<th>' + h + '</th>').join('') + '</tr></thead>';
    const tb = document.createElement('tbody');
    rows.forEach((r) => {
      const tr = document.createElement('tr');
      tr.innerHTML = r.map((c) => '<td>' + c + '</td>').join('');
      tb.appendChild(tr);
    });
    el.appendChild(tb);
  }

  function joinPlay(kind) {
    const table = document.getElementById('join-table');
    const msg = document.getElementById('join-msg');
    if (kind === 'users') {
      if (msg) msg.textContent = 'SELECT * FROM users';
      paintTable(table, ['id', 'jmeno'], JOIN_USERS.map((u) => [u.id, u.jmeno]));
    } else if (kind === 'todos') {
      if (msg) msg.textContent = 'SELECT * FROM todos';
      paintTable(table, ['id', 'user_id', 'text'], JOIN_TODOS.map((t) => [t.id, t.user_id, t.text]));
    } else if (kind === 'inner') {
      if (msg) msg.textContent = 'INNER JOIN — jen úkoly s uživatelem (Eva tu není)';
      const rows = JOIN_TODOS.map((t) => {
        const u = JOIN_USERS.find((x) => x.id === t.user_id);
        return [t.id, t.text, u.jmeno];
      });
      paintTable(table, ['id', 'text', 'jmeno'], rows);
    } else {
      if (msg) msg.textContent = 'LEFT JOIN users → todos — Eva zůstane, text je prázdný';
      const rows = [];
      JOIN_USERS.forEach((u) => {
        const mine = JOIN_TODOS.filter((t) => t.user_id === u.id);
        if (!mine.length) rows.push([u.jmeno, 'NULL']);
        mine.forEach((t) => rows.push([u.jmeno, t.text]));
      });
      paintTable(table, ['jmeno', 'text'], rows);
    }
  }

  function modelPick(kind) {
    const view = document.getElementById('model-view');
    if (!view) return;
    if (kind === 'sql') {
      view.innerHTML = '<table class="sql-table"><thead><tr><th>user_id</th><th>text</th><th>štítek</th></tr></thead><tbody><tr><td>1</td><td>Nakoupit</td><td>obchod</td></tr></tbody></table>';
    } else {
      view.innerHTML = '<div class="doc-card">{ "text": "Nakoupit", "autor": "Anna", "stitky": ["obchod"] }</div>';
    }
  }

  let redisStore = null;
  let redisTimer = null;
  function redisPaint(msg, value) {
    const m = document.getElementById('redis-msg');
    const o = document.getElementById('redis-out');
    if (m) m.textContent = msg;
    if (o) o.textContent = value;
  }
  function redisSet() {
    redisStore = { data: '[{ "id": 1, "text": "Nakoupit" }]', exp: Date.now() + 5000 };
    if (redisTimer) clearInterval(redisTimer);
    redisTimer = setInterval(() => {
      if (!redisStore) return;
      const left = Math.max(0, Math.ceil((redisStore.exp - Date.now()) / 1000));
      if (left <= 0) {
        redisStore = null;
        redisPaint('TTL vypršel — klíč zmizel', 'null');
        clearInterval(redisTimer);
      } else {
        redisPaint('SET todos:all EX 5 — zbývá ' + left + ' s', redisStore.data);
      }
    }, 250);
    redisPaint('SET todos:all EX 5', redisStore.data);
  }
  function redisGet() {
    if (!redisStore || Date.now() > redisStore.exp) {
      redisStore = null;
      redisPaint('GET todos:all → miss', 'null');
      return;
    }
    redisPaint('GET todos:all → hit', redisStore.data);
  }
  function redisDel() {
    redisStore = null;
    redisPaint('DEL todos:all', 'null');
  }

  const LIKE_ROWS = [
    { id: 1, text: 'Naučit SQL' },
    { id: 2, text: 'Napsat API' },
    { id: 3, text: 'Otestovat API' },
    { id: 4, text: 'Koupit mléko' },
  ];
  function likeRun() {
    const q = (document.getElementById('like-in')?.value || '').trim();
    const table = document.getElementById('like-table');
    const msg = document.getElementById('like-msg');
    const rows = LIKE_ROWS.filter((r) => r.text.toLowerCase().includes(q.toLowerCase()));
    if (msg) msg.textContent = "SELECT * FROM todos WHERE text LIKE '%" + q + "%'";
    paintTable(table, ['id', 'text'], rows.map((r) => [r.id, r.text]));
  }
  function aggPick(step) {
    const out = document.getElementById('agg-out');
    if (!out) return;
    if (step === 1) {
      out.textContent = '$match hotovo:false\n[\n  { userId: 1, text: "Nakoupit" },\n  { userId: 1, text: "JOIN" },\n  { userId: 2, text: "API" }\n]';
    } else if (step === 2) {
      out.textContent = '$group podle userId\n[\n  { _id: 1, pocet: 2 },\n  { _id: 2, pocet: 1 }\n]';
    } else {
      out.textContent = '$sort pocet sestupně\n[\n  { _id: 1, pocet: 2 },\n  { _id: 2, pocet: 1 }\n]';
    }
  }

  Object.assign(window, { joinPlay, modelPick, redisSet, redisGet, redisDel, likeRun, aggPick, quiz });
  document.addEventListener('DOMContentLoaded', () => {
    joinPlay('inner');
    modelPick('sql');
    likeRun();
  });
