  const FLOW = {
    1: 'HTTP: klient pošle GET /todos/1',
    2: 'Controller přečte id a zavolá service',
    3: 'Service požádá repository o řádek',
    4: 'TypeORM pošle SELECT do SQLite a vrátí JSON',
  };
  function flowPick(step) {
    const msg = document.getElementById('flow-msg');
    if (msg) msg.textContent = FLOW[step];
  }
  function dtoSend() {
    const text = document.getElementById('dto-text')?.value.trim();
    const out = document.getElementById('dto-out');
    if (!out) return;
    if (!text) {
      out.textContent = '400 Bad Request\n{ "message": ["text should not be empty"] }';
      return;
    }
    out.textContent = '201 Created\n{ "id": 4, "text": "' + text.replace(/"/g, '') + '", "hotovo": false }';
  }
  const LAYERS = {
    mw: 'Middleware: zaloguje požadavek nebo nastaví CORS. Pak pustí dál.',
    guard: 'Guard: rozhodne, jestli smíš pokračovat. false → 403.',
    pipe: 'Pipe: převede id na číslo a zkontroluje DTO. Špatný vstup → 400.',
    int: 'Interceptor: obalí volání — čas, log, úprava odpovědi.',
  };
  function layerPick(kind) {
    const msg = document.getElementById('layer-msg');
    if (msg) msg.textContent = LAYERS[kind];
  }
  const NEST_TODOS = [
    { id: 1, text: 'Naučit NestJS' },
    { id: 2, text: 'Připojit TypeORM' },
    { id: 3, text: 'Uložit do SQLite' },
    { id: 4, text: 'Vypnout synchronize' },
  ];
  function nestPage(page) {
    const limit = 2;
    const data = NEST_TODOS.slice((page - 1) * limit, page * limit);
    const out = document.getElementById('nest-page-out');
    if (out) out.textContent = JSON.stringify({ page, skip: (page - 1) * limit, take: limit, data }, null, 2);
  }
  Object.assign(window, { flowPick, dtoSend, layerPick, nestPage, quiz });
  document.addEventListener('DOMContentLoaded', () => nestPage(1));
