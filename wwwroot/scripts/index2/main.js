  const HLJS_DARK = 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-dark.min.css';
  const HLJS_LIGHT = 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-light.min.css';
  const REVEAL_DARK = 'https://cdnjs.cloudflare.com/ajax/libs/reveal.js/5.1.0/theme/black.min.css';
  const REVEAL_LIGHT = 'https://cdnjs.cloudflare.com/ajax/libs/reveal.js/5.1.0/theme/white.min.css';

  function highlightCodeBlocks() {
    if (typeof hljs === 'undefined') return;
    document.querySelectorAll('pre code').forEach(el => {
      delete el.dataset.highlighted;
      hljs.highlightElement(el);
    });
  }

  function applyTheme(theme) {
    const next = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('presentation-theme', next);
    const hl = document.getElementById('hljs-theme');
    if (hl) hl.href = next === 'light' ? HLJS_LIGHT : HLJS_DARK;
    const reveal = document.getElementById('reveal-theme');
    if (reveal) reveal.href = next === 'light' ? REVEAL_LIGHT : REVEAL_DARK;
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      if (window.KurzThemeMotion) window.KurzThemeMotion.decorate(btn);
      btn.title = next === 'light' ? 'Tmavý režim' : 'Světlý režim';
      btn.setAttribute('aria-label', btn.title);
    }
    highlightCodeBlocks();
  }

  document.getElementById('theme-toggle').addEventListener('click', (event) => {
    const cur = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = cur === 'light' ? 'dark' : 'light';
    if (window.KurzThemeMotion) window.KurzThemeMotion.run(() => applyTheme(next), event);
    else applyTheme(next);
  });

  (function syncThemeUi() {
    const t = document.documentElement.getAttribute('data-theme') || 'dark';
    const reveal = document.getElementById('reveal-theme');
    const hl = document.getElementById('hljs-theme');
    if (reveal) reveal.href = t === 'light' ? REVEAL_LIGHT : REVEAL_DARK;
    if (hl) hl.href = t === 'light' ? HLJS_LIGHT : HLJS_DARK;
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      if (window.KurzThemeMotion) window.KurzThemeMotion.decorate(btn);
      btn.title = t === 'light' ? 'Tmavý režim' : 'Světlý režim';
      btn.setAttribute('aria-label', btn.title);
    }
  })();

  Reveal.initialize({
    hash: true,
    slideNumber: 'c/t',
    transition: 'fade',
    backgroundTransition: 'fade',
    transitionSpeed: 'fast',
    controls: true,
    progress: true,
    center: false,
    width: 1280,
    height: 720,
    margin: 0.08,
    scrollActivationWidth: 0,
  });

  const navStart = document.getElementById('nav-start');
  function updateNavStart() {
    const i = Reveal.getIndices();
    navStart.classList.toggle('visible', i.h > 0 || i.v > 0);
  }
  navStart.addEventListener('click', () => Reveal.slide(0));
  Reveal.on('ready', () => { updateNavStart(); highlightCodeBlocks(); });
  Reveal.on('slidechanged', () => { updateNavStart(); highlightCodeBlocks(); });

  function quiz(btn, groupId, correct) {
    const group = document.getElementById(groupId);
    if (group.dataset.answered) return;
    group.dataset.answered = '1';
    const fb = document.getElementById(groupId + '-fb');
    Array.from(group.querySelectorAll('.qopt')).forEach(b => { b.disabled = true; });
    if (correct) {
      btn.classList.add('ok');
      fb.innerHTML = '<span style="color:var(--c-green)">✅ Správně! Výborně!</span>';
    } else {
      btn.classList.add('nope');
      fb.innerHTML = '<span style="color:var(--c-danger)">❌ Bohužel ne. Správná odpověď je tučně označená výše.</span>';
      Array.from(group.querySelectorAll('.qopt')).forEach(b => {
        if (b.onclick.toString().includes('true')) b.classList.add('ok');
      });
    }
  }

  // ── Interaktivní ukázky na slajdech ────────
  const PROPS_DEMO = [
    { titul: 'React', popis: 'UI knihovna' },
    { titul: 'Vite', popis: 'Build tool & dev server' },
    { titul: 'Redux', popis: 'Globální stav aplikace' },
  ];

  let rcCount = 0;
  let histCount = 0;
  let reduxKrokIdx = -1;
  let effectDemoTimer = null;
  let reduxMiniState = { polozky: [] };

  function jsxDemoSync() {
    const inp = document.getElementById('jsx-demo-input');
    const out = document.getElementById('jsx-demo-out');
    if (inp && out) out.textContent = inp.value.trim() || '…';
  }

  function jsxDemoInit() {
    const y = document.getElementById('jsx-demo-year');
    if (y) y.textContent = String(new Date().getFullYear());
    jsxDemoSync();
  }

  function propsDemoPick(i) {
    const d = PROPS_DEMO[i];
    if (!d) return;
    const tit = document.getElementById('props-demo-titul');
    const pop = document.getElementById('props-demo-popis');
    if (tit) tit.textContent = d.titul;
    if (pop) pop.textContent = d.popis;
    document.querySelectorAll('#props-demo-btns .demo-btn-sm').forEach((b, j) => {
      b.classList.toggle('active', j === i);
    });
  }

  function formDemoSync() {
    const inp = document.getElementById('form-demo-input');
    const echo = document.getElementById('form-demo-echo');
    if (inp && echo) echo.textContent = 'Stav: "' + inp.value + '"';
  }

  function formDemoSubmit(e) {
    e.preventDefault();
    const inp = document.getElementById('form-demo-input');
    const msg = document.getElementById('form-demo-msg');
    if (!inp || !msg) return;
    const t = inp.value.trim();
    if (!t) {
      msg.textContent = 'Nejdřív něco napiš do inputu';
      return;
    }
    msg.textContent = '✓ Odesláno: „' + t + '“';
    inp.value = '';
    formDemoSync();
  }

  function effectDemoLoad() {
    const status = document.getElementById('effect-demo-status');
    const name = document.getElementById('effect-demo-name');
    const btn = document.getElementById('effect-demo-btn');
    if (!status) return;
    if (effectDemoTimer) clearTimeout(effectDemoTimer);
    if (btn) btn.disabled = true;
    if (name) name.style.display = 'none';
    status.textContent = 'Načítám…';
    status.className = 'react-demo-loading';
    effectDemoTimer = setTimeout(() => {
      status.textContent = 'Data načtena ✓';
      status.className = 'react-demo-muted';
      if (name) {
        name.textContent = 'Anna Nováková';
        name.style.display = 'block';
      }
      if (btn) btn.disabled = false;
    }, 1100);
  }

  function rcInc() {
    rcCount += 1;
    const el = document.getElementById('rc-count');
    if (el) el.textContent = String(rcCount);
  }

  function rcReset() {
    rcCount = 0;
    const el = document.getElementById('rc-count');
    if (el) el.textContent = '0';
  }

  function histCounterInc() {
    histCount += 1;
    const el = document.getElementById('hist-counter');
    if (el) el.textContent = String(histCount);
  }

  function histCounterReset() {
    histCount = 0;
    const el = document.getElementById('hist-counter');
    if (el) el.textContent = '0';
  }

  function classDemoToggle(el) {
    if (el) el.classList.toggle('done');
  }

  function modDemoToggle(el) {
    if (el) el.classList.toggle('done');
  }

  function tagDemoPick(typ) {
    const el = document.getElementById('tag-demo-preview');
    if (!el) return;
    el.className = 'tag-pill' + (typ === 'info' ? '' : ' tag-' + typ);
    el.textContent = 'náhled: ' + typ;
    const row = el.closest('.style-live')?.querySelector('.demo-btn-row');
    if (row) {
      const types = ['info', 'ok', 'err'];
      row.querySelectorAll('.demo-btn-sm').forEach((b, i) => {
        b.classList.toggle('active', types[i] === typ);
      });
    }
  }

  function progressDemoSync(range) {
    const v = range.value;
    const lbl = document.getElementById('progress-demo-label');
    const fill = document.getElementById('progress-demo-fill');
    if (lbl) lbl.textContent = 'Hotovo: ' + v + ' %';
    if (fill) fill.style.width = v + '%';
  }

  const REDUX_ANIM_MSGS = [
    'Uživatel klikl — komponenta volá dispatch',
    'Reducer vrací nový stav',
    'Store je aktualizovaný',
    'useSelector — React překreslí UI',
  ];

  function reduxAnimRun() {
    const steps = document.querySelectorAll('#redux-anim-steps .redux-flow-step');
    const msg = document.getElementById('redux-anim-msg');
    if (!steps.length) return;
    steps.forEach(s => s.classList.remove('active'));
    let i = 0;
    function tick() {
      if (i > 0) steps[i - 1].classList.remove('active');
      if (i >= steps.length) {
        if (msg) msg.textContent = 'Hotovo — jednosměrný tok ✓';
        return;
      }
      steps[i].classList.add('active');
      if (msg) msg.textContent = REDUX_ANIM_MSGS[i];
      i += 1;
      setTimeout(tick, 750);
    }
    tick();
  }

  const REDUX_KROK_MSGS = [
    'Krok 1 — formulář: uživatel píše úkol',
    'Krok 2 — dispatch(pridej("…"))',
    'Krok 3 — reducer přidá do polozky',
    'Krok 4 — store má nový stav',
    'Krok 5 — TodoList přes useSelector',
    'Krok 6 — React vykreslí seznam',
  ];

  function reduxKrokPaint() {
    const steps = document.querySelectorAll('#redux-krok-list .redux-step');
    const msg = document.getElementById('redux-krok-msg');
    steps.forEach((s, i) => {
      s.classList.toggle('krok-active', i === reduxKrokIdx);
      s.style.opacity = reduxKrokIdx < 0 ? '1' : (i <= reduxKrokIdx ? '1' : '0.45');
    });
    if (msg) {
      msg.textContent = reduxKrokIdx < 0
        ? 'Klikni „Další krok“'
        : REDUX_KROK_MSGS[reduxKrokIdx];
    }
  }

  function reduxKrokNext() {
    const steps = document.querySelectorAll('#redux-krok-list .redux-step');
    if (!steps.length) return;
    reduxKrokIdx = reduxKrokIdx >= steps.length - 1 ? 0 : reduxKrokIdx + 1;
    reduxKrokPaint();
  }

  function reduxKrokReset() {
    reduxKrokIdx = -1;
    reduxKrokPaint();
  }

  function reduxMiniReducer(state, action) {
    switch (action.type) {
      case 'PRIDEJ':
        return {
          polozky: state.polozky.concat({
            id: Date.now(),
            text: action.payload,
            hotovo: false,
          }),
        };
      case 'PREPNI':
        return {
          polozky: state.polozky.map(t =>
            t.id === action.payload ? { ...t, hotovo: !t.hotovo } : t
          ),
        };
      default:
        return state;
    }
  }

  function reduxMiniDispatch(action) {
    reduxMiniState = reduxMiniReducer(reduxMiniState, action);
    reduxMiniRender();
  }

  function reduxMiniRender() {
    const storeEl = document.getElementById('redux-mini-store');
    const list = document.getElementById('redux-mini-list');
    if (storeEl) {
      storeEl.textContent = 'store: ' + JSON.stringify(reduxMiniState, null, 2);
    }
    if (!list) return;
    list.innerHTML = '';
    reduxMiniState.polozky.forEach(t => {
      const li = document.createElement('li');
      if (t.hotovo) li.classList.add('hotovo');
      li.textContent = (t.hotovo ? '✅ ' : '⬜ ') + t.text;
      li.onclick = () => reduxMiniDispatch({ type: 'PREPNI', payload: t.id });
      list.appendChild(li);
    });
  }

  let btnDemoN = 0;
  let eventDemoN = 0;
  let tsTypeKind = 'string';
  const CHILDREN_DEMO = [
    '<p style="margin:0;font-size:.85rem;">Toto je children — libovolný JSX.</p>',
    '<ul class="react-demo-list" style="margin:0;"><li>✅ První bod</li><li>⬜ Druhý bod</li></ul>',
    '<button type="button" class="react-demo-btn" style="margin-top:4px;">Akce uvnitř children</button>',
  ];
  let listDemoFilter = 'vse';
  let listDemoItems = [
    { id: 1, text: 'Naučit React', hotovo: true, priorita: 'vysoka' },
    { id: 2, text: 'Nastylovat CSS', hotovo: false, priorita: 'stredni' },
    { id: 3, text: 'Redux selectors', hotovo: false, priorita: 'nizka' },
  ];
  let listDemoNextId = 4;

  function btnDemoClick() {
    btnDemoN += 1;
    const el = document.getElementById('btn-demo-n');
    if (el) el.textContent = String(btnDemoN);
  }

  function eventDemoInc() {
    eventDemoN += 1;
    const el = document.getElementById('event-demo-n');
    if (el) el.textContent = String(eventDemoN);
  }

  function childrenDemoPick(i) {
    const body = document.getElementById('children-demo-body');
    if (body && CHILDREN_DEMO[i] != null) body.innerHTML = CHILDREN_DEMO[i];
    const row = body?.closest('.style-live')?.querySelector('.demo-btn-row');
    if (row) row.querySelectorAll('.demo-btn-sm').forEach((b, j) => b.classList.toggle('active', j === i));
  }

  function listDemoFiltered() {
    if (listDemoFilter === 'aktivni') return listDemoItems.filter(u => !u.hotovo);
    if (listDemoFilter === 'hotove') return listDemoItems.filter(u => u.hotovo);
    return listDemoItems;
  }

  function listDemoRender() {
    const ul = document.getElementById('list-demo-ul');
    if (!ul) return;
    ul.innerHTML = '';
    const items = listDemoFiltered();
    if (!items.length) {
      const li = document.createElement('li');
      li.style.opacity = '0.7';
      li.textContent = '— prázdný filtr —';
      ul.appendChild(li);
      return;
    }
    items.forEach(u => {
      const li = document.createElement('li');
      li.style.cursor = 'pointer';
      const prio = { nizka: '·nízká', stredni: '·střední', vysoka: '·vysoká' }[u.priorita] || '';
      li.textContent = (u.hotovo ? '✅ ' : '⬜ ') + u.text + ' ' + prio;
      li.onclick = () => {
        u.hotovo = !u.hotovo;
        listDemoRender();
      };
      ul.appendChild(li);
    });
  }

  function listDemoFilterPick(f) {
    listDemoFilter = f;
    document.querySelectorAll('[data-list-f]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-list-f') === f);
    });
    listDemoRender();
  }

  function listDemoAdd() {
    const texts = ['Napsat testy', 'Code review', 'Nasadit na server', 'Dokumentace'];
    const prios = ['nizka', 'stredni', 'vysoka'];
    const text = texts[listDemoItems.length % texts.length];
    listDemoItems.unshift({
      id: listDemoNextId++,
      text,
      hotovo: false,
      priorita: prios[listDemoItems.length % prios.length],
    });
    listDemoRender();
  }

  function listDemoReset() {
    listDemoFilter = 'vse';
    listDemoItems = [
      { id: 1, text: 'Naučit React', hotovo: true, priorita: 'vysoka' },
      { id: 2, text: 'Nastylovat CSS', hotovo: false, priorita: 'stredni' },
      { id: 3, text: 'Redux selectors', hotovo: false, priorita: 'nizka' },
    ];
    listDemoNextId = 4;
    document.querySelectorAll('[data-list-f]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-list-f') === 'vse');
    });
    listDemoRender();
  }

  function tsTypePick(kind) {
    tsTypeKind = kind;
    document.querySelectorAll('#ts-type-btns .demo-btn-sm').forEach(b => {
      b.classList.toggle('active', b.textContent === kind);
    });
    const msg = document.getElementById('ts-type-msg');
    if (msg) msg.textContent = 'Zadej hodnotu pro typ ' + kind;
    tsTypeCheck();
  }

  function tsTypeCheck() {
    const inp = document.getElementById('ts-type-input');
    const msg = document.getElementById('ts-type-msg');
    if (!inp || !msg) return;
    const v = inp.value;
    let ok = false;
    if (tsTypeKind === 'string') ok = typeof v === 'string';
    else if (tsTypeKind === 'number') ok = v.trim() !== '' && !Number.isNaN(Number(v));
    else if (tsTypeKind === 'boolean') ok = /^(true|false)$/i.test(v.trim());
    msg.textContent = ok
      ? '✓ Hodnota sedí na typ ' + tsTypeKind
      : '✗ TypeScript: typ ' + tsTypeKind + ' — hodnota nesedí';
    msg.className = 'demo-toast ' + (ok ? 'ok' : 'err');
  }

  function tsPropsPick(i) {
    const d = PROPS_DEMO[i];
    if (!d) return;
    const tit = document.getElementById('ts-props-titul');
    const pop = document.getElementById('ts-props-popis');
    const log = document.getElementById('ts-props-log');
    if (tit) tit.textContent = d.titul;
    if (pop) pop.textContent = d.popis;
    if (log) log.textContent = '✓ typy: titul string, popis string — props OK';
    document.querySelectorAll('#ts-props-btns .demo-btn-sm').forEach((b, j) => {
      b.classList.toggle('active', j === i);
    });
  }

  function tsCompileRun() {
    const out = document.getElementById('ts-compile-out');
    if (!out) return;
    out.innerHTML = '<span class="ok">$ tsc --noEmit</span>\n'
      + '<span class="ok">✓ src/App.tsx — OK</span>\n'
      + '<span class="ok">✓ src/components/TodoList.tsx — OK</span>\n'
      + '<span class="err">✗ src/utils.ts(12,5): Type \'string\' is not assignable to type \'number\'.</span>\n'
      + '<span>→ Oprav typ nebo hodnotu — chyba ještě před npm run dev</span>';
  }

  const DRILL_PATHS = [
    'App [ukoly, setUkoly]',
    'App → Layout (props)',
    'Layout → Sidebar (jen čte ukoly)',
    'Layout → TodoList (props)',
    'TodoList → Row (props) — zbytečné předávání',
  ];
  let drillIdx = 0;

  function drillDemoNext() {
    const el = document.getElementById('drill-demo-path');
    if (!el) return;
    drillIdx = (drillIdx + 1) % DRILL_PATHS.length;
    el.textContent = DRILL_PATHS[drillIdx];
  }

  function storeDemoRead() {
    const msg = document.getElementById('store-demo-msg');
    const n = reduxMiniState.polozky.length;
    if (msg) {
      msg.textContent = n
        ? 'useSelector → ' + n + ' úkol(ů) ze store (bez props)'
        : 'useSelector → store.prázdné (zkus dispatch na dalším slajdu)';
    }
  }

  function reduxMiniAdd() {
    const inp = document.getElementById('redux-mini-input');
    const log = document.getElementById('redux-mini-log');
    const text = inp?.value.trim();
    if (!text) {
      if (log) log.textContent = 'Napiš text úkolu';
      return;
    }
    reduxMiniDispatch({ type: 'PRIDEJ', payload: text });
    if (inp) inp.value = '';
    if (log) log.textContent = '✓ dispatch(pridej("' + text + '")) → reducer → store → UI';
  }

  Object.assign(window, {
    jsxDemoSync, propsDemoPick, formDemoSync, formDemoSubmit, effectDemoLoad,
    rcInc, rcReset, histCounterInc, histCounterReset, classDemoToggle,
    modDemoToggle, tagDemoPick, progressDemoSync, reduxAnimRun, reduxKrokNext,
    reduxKrokReset, reduxMiniAdd, drillDemoNext, storeDemoRead,
    btnDemoClick, eventDemoInc, childrenDemoPick, listDemoAdd, listDemoReset, listDemoFilterPick,
    tsTypePick, tsTypeCheck, tsPropsPick, tsCompileRun, quiz,
  });

  document.addEventListener('DOMContentLoaded', () => {
    jsxDemoInit();
    reduxMiniRender();
    reduxKrokPaint();
    formDemoSync();
    listDemoRender();
    tsTypePick('string');
  });

  // ── Živá Todo ukázka (Redux princip) ─────
  let todoDemoState = { polozky: [] };

  function todoDemoReducer(state, action) {
    switch (action.type) {
      case 'PRIDEJ':
        return {
          polozky: state.polozky.concat({
            id: Date.now(),
            text: action.payload,
            hotovo: false,
          }),
        };
      case 'PREPNI':
        return {
          polozky: state.polozky.map(t =>
            t.id === action.payload ? { ...t, hotovo: !t.hotovo } : t
          ),
        };
      default:
        return state;
    }
  }

  function todoDemoDispatch(action) {
    todoDemoState = todoDemoReducer(todoDemoState, action);
    todoDemoRender();
  }

  function todoDemoRender() {
    const list = document.getElementById('todo-demo-list');
    const empty = document.getElementById('todo-demo-empty');
    const count = document.getElementById('todo-demo-count');
    if (!list) return;

    const { polozky } = todoDemoState;
    if (count) count.textContent = polozky.length ? `(${polozky.length})` : '';

    if (empty) empty.style.display = polozky.length ? 'none' : 'block';
    list.innerHTML = '';

    polozky.forEach(t => {
      const li = document.createElement('li');
      if (t.hotovo) li.classList.add('hotovo');
      li.innerHTML = `<span>${t.hotovo ? '✅' : '⬜'}</span><span>${escapeHtml(t.text)}</span>`;
      li.onclick = () => todoDemoDispatch({ type: 'PREPNI', payload: t.id });
      list.appendChild(li);
    });
  }

  function escapeHtml(text) {
    const d = document.createElement('div');
    d.textContent = text;
    return d.innerHTML;
  }

  function todoDemoAdd(e) {
    e.preventDefault();
    const input = document.getElementById('todo-demo-input');
    const text = input?.value.trim();
    if (!text) return;
    todoDemoDispatch({ type: 'PRIDEJ', payload: text });
    input.value = '';
  }

  document.addEventListener('DOMContentLoaded', todoDemoRender);
