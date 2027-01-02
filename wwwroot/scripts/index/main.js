  // ── Highlight.js (preskočí .no-highlight) ──
  function highlightCodeBlocks() {
    if (typeof hljs === 'undefined') return;
    document.querySelectorAll('pre code').forEach(el => {
      if (el.classList.contains('no-highlight')) return;
      delete el.dataset.highlighted;
      hljs.highlightElement(el);
    });
  }

  // ── Světlý / tmavý režim ─────────────────
  const HLJS_DARK = 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-dark.min.css';
  const HLJS_LIGHT = 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-light.min.css';

  function applyTheme(theme) {
    const next = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('presentation-theme', next);
    const hl = document.getElementById('hljs-theme');
    if (hl) hl.href = next === 'light' ? HLJS_LIGHT : HLJS_DARK;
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
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      if (window.KurzThemeMotion) window.KurzThemeMotion.decorate(btn);
      btn.title = t === 'light' ? 'Tmavý režim' : 'Světlý režim';
      btn.setAttribute('aria-label', btn.title);
    }
  })();

  // ── Reveal init ──────────────────────────
  Reveal.initialize({
    hash: true,
    slideNumber: 'c/t',
    transition: 'fade',
    backgroundTransition: 'fade',
    transitionSpeed: 'fast',
    controls: true,
    progress: true,
    center: false,
    plugins: [],
    width: 1280,
    height: 720,
    margin: 0.08,
    scrollActivationWidth: 0,
  });

  // ── Animace: Jak funguje web ─────────────
  const WEB_FLOW_URL = 'pizzerie.cz';
  let webFlowPlaying = false;
  let webFlowGen = 0;

  function wfDelay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function wfSetExplainer(text) {
    const el = document.getElementById('wf-explainer');
    if (!el) return;
    el.classList.add('is-fading');
    setTimeout(() => {
      el.textContent = text;
      el.classList.remove('is-fading');
    }, 180);
  }

  function wfReset() {
    const root = document.getElementById('web-flow-root');
    if (!root) return;
    root.classList.remove('is-playing', 'is-done');
    wfSetExplainer('Klikni ↻ nebo počkej — ukážeme celý postup krok za krokem.');
    const url = document.getElementById('wf-url');
    const cursor = document.getElementById('wf-cursor');
    if (url) url.textContent = '';
    if (cursor) cursor.classList.remove('is-off');
    [1, 2, 3].forEach((n) => {
      const step = document.getElementById('wf-step-' + n);
      if (step) step.classList.remove('is-active', 'is-done');
    });
    [1, 2].forEach((n) => {
      const conn = document.getElementById('wf-conn-' + n);
      if (conn) conn.classList.remove('is-active', 'is-sending');
    });
    document.querySelectorAll('.web-flow-file').forEach((f) => f.classList.remove('is-sent'));
    const loader = document.getElementById('wf-loader');
    const screen = document.getElementById('wf-screen');
    if (loader) loader.classList.remove('is-hidden');
    if (screen) screen.classList.remove('is-visible');
  }

  async function wfTypeUrl(gen) {
    const url = document.getElementById('wf-url');
    const cursor = document.getElementById('wf-cursor');
    if (!url) return;
    url.textContent = '';
    for (let i = 0; i < WEB_FLOW_URL.length; i++) {
      if (gen !== webFlowGen) return;
      url.textContent += WEB_FLOW_URL[i];
      await wfDelay(95);
    }
    if (cursor) cursor.classList.add('is-off');
  }

  async function wfSendPacket(connId, gen) {
    const conn = document.getElementById('wf-conn-' + connId);
    if (!conn || gen !== webFlowGen) return;
    conn.classList.add('is-active');
    conn.classList.remove('is-sending');
    void conn.offsetWidth;
    conn.classList.add('is-sending');
    await wfDelay(900);
    conn.classList.remove('is-sending', 'is-active');
  }

  async function wfRevealFiles(gen) {
    const files = document.querySelectorAll('#wf-files .web-flow-file');
    for (const file of files) {
      if (gen !== webFlowGen) return;
      file.classList.add('is-sent');
      await wfDelay(320);
    }
  }

  async function playWebFlow() {
    const root = document.getElementById('web-flow-root');
    const slide = document.querySelector('.web-flow-slide');
    if (!root || !slide || webFlowPlaying) return;
    if (!slide.classList.contains('present')) return;

    webFlowPlaying = true;
    webFlowGen += 1;
    const gen = webFlowGen;
    root.classList.add('is-playing');
    root.classList.remove('is-done');
    wfReset();
    root.classList.add('is-playing');

    const step = (n) => document.getElementById('wf-step-' + n);

    wfSetExplainer('Začínáš ty — v prohlížeči (Chrome, Firefox…) napíšeš adresu stránky.');
    step(1)?.classList.add('is-active');
    await wfTypeUrl(gen);
    if (gen !== webFlowGen) return;
    await wfDelay(500);

    wfSetExplainer('Požadavek jde přes internet na server — počítač, kde má pizzerie uložené soubory.');
    step(1)?.classList.replace('is-active', 'is-done');
    await wfSendPacket(1, gen);
    if (gen !== webFlowGen) return;

    step(2)?.classList.add('is-active');
    wfSetExplainer('Server odešle soubory: HTML (text), CSS (barvy), obrázky…');
    await wfRevealFiles(gen);
    if (gen !== webFlowGen) return;
    await wfDelay(600);

    wfSetExplainer('Soubory se vrátí do tvého prohlížeče.');
    step(2)?.classList.replace('is-active', 'is-done');
    await wfSendPacket(2, gen);
    if (gen !== webFlowGen) return;

    step(3)?.classList.add('is-active');
    wfSetExplainer('Prohlížeč z nich složí hotovou stránku — to vidíš na obrazovce.');
    await wfDelay(700);
    const loader = document.getElementById('wf-loader');
    const screen = document.getElementById('wf-screen');
    if (loader) loader.classList.add('is-hidden');
    if (screen) screen.classList.add('is-visible');
    if (gen !== webFlowGen) return;
    await wfDelay(900);

    step(3)?.classList.replace('is-active', 'is-done');
    wfSetExplainer('Hotovo! Adresa → server → prohlížeč. Tak funguje skoro každý web.');
    root.classList.remove('is-playing');
    root.classList.add('is-done');
    webFlowPlaying = false;
  }

  function initWebFlow() {
    const replay = document.getElementById('wf-replay');
    if (replay && !replay.dataset.bound) {
      replay.dataset.bound = '1';
      replay.addEventListener('click', () => {
        webFlowPlaying = false;
        playWebFlow();
      });
    }
  }

  function onWebFlowSlide() {
    const slide = document.querySelector('.web-flow-slide');
    if (!slide) return;
    if (slide.classList.contains('present')) {
      initWebFlow();
      setTimeout(() => playWebFlow(), 400);
    } else {
      webFlowGen += 1;
      webFlowPlaying = false;
      wfReset();
    }
  }

  Reveal.on('ready', () => {
    initWebFlow();
    onWebFlowSlide();
  });
  Reveal.on('slidechanged', onWebFlowSlide);

  // ── Návrat na začátek ────────────────────
  const navStart = document.getElementById('nav-start');
  function updateNavStart() {
    const i = Reveal.getIndices();
    navStart.classList.toggle('visible', i.h > 0 || i.v > 0);
  }
  navStart.addEventListener('click', () => Reveal.slide(0));
  Reveal.on('ready', updateNavStart);
  Reveal.on('slidechanged', updateNavStart);

  // ── Highlight.js ─────────────────────────
  document.addEventListener('DOMContentLoaded', highlightCodeBlocks);

  // ── Quiz ─────────────────────────────────
  function quiz(btn, groupId, correct) {
    const group = document.getElementById(groupId);
    if (group.dataset.answered) return;
    group.dataset.answered = '1';

    const fb = document.getElementById(groupId + '-fb');
    Array.from(group.querySelectorAll('.qopt')).forEach(b => {
      b.disabled = true;
    });

    if (correct) {
      btn.classList.add('ok');
      fb.innerHTML = '<span style="color:var(--c-green)">✅ Správně! Výborně!</span>';
    } else {
      btn.classList.add('nope');
      fb.innerHTML = '<span style="color:var(--c-danger)">❌ Bohužel ne. Správná odpověď je tučně označená výše.</span>';
      // Zvýrazni správnou
      Array.from(group.querySelectorAll('.qopt')).forEach(b => {
        if (b.onclick.toString().includes('true')) b.classList.add('ok');
      });
    }
  }

  // ── JS živé ukázky ─────────────────────
  function jsDemoConsole() {
    const el = document.getElementById('js-demo-console-out');
    if (el) el.textContent = '> Ahoj z JavaScriptu!';
  }

  function jsDemoPromenne() {
    const el = document.getElementById('js-demo-promenne-out');
    if (!el) return;
    const jmeno = 'Jana';
    const vek = 25;
    el.textContent = '> ' + jmeno + '\n> Věk: ' + vek + '\n> NAZEV_WEBU → Moje stránka';
  }

  function jsDemoVek() {
    const el = document.getElementById('js-demo-vek-out');
    const input = document.getElementById('js-demo-vek');
    if (!el || !input) return;
    const vek = parseInt(input.value, 10) || 0;
    let zprava;
    if (vek >= 18) zprava = 'Dospělý 🎉';
    else if (vek >= 15) zprava = 'Teenager';
    else zprava = 'Dítě';
    el.textContent = 'Věk ' + vek + ' → ' + zprava;
  }

  function jsDemoPozdrav() {
    const el = document.getElementById('js-demo-pozdrav-out');
    const input = document.getElementById('js-demo-jmeno');
    if (!el || !input) return;
    const jmeno = input.value.trim() || 'Karel';
    function pozdrav(name) { return 'Ahoj, ' + name + '!'; }
    el.textContent = pozdrav(jmeno);
  }

  function jsDemoSectiFn() {
    const el = document.getElementById('js-demo-secti-fn-out');
    const aEl = document.getElementById('js-demo-a-fn');
    const bEl = document.getElementById('js-demo-b-fn');
    if (!el || !aEl || !bEl) return;
    const secti = (a, b) => a + b;
    const a = parseFloat(aEl.value) || 0;
    const b = parseFloat(bEl.value) || 0;
    el.textContent = 'secti(' + a + ', ' + b + ') → ' + secti(a, b);
  }

  function jsDemoPole() {
    const list = document.getElementById('js-demo-pole-out');
    const con = document.getElementById('js-demo-pole-console');
    if (!list || !con) return;
    const ovoce = ['jablko', 'hruška', 'švestka'];
    list.innerHTML = '';
    let lines = '> ovoce[0] → ' + ovoce[0] + '\n> délka → ' + ovoce.length + '\n';
    ovoce.forEach((polozka, i) => {
      const li = document.createElement('li');
      li.textContent = polozka;
      list.appendChild(li);
      lines += '> ' + i + ': ' + polozka + '\n';
    });
    con.textContent = lines.trim();
  }

  function jsDemoDom() {
    const nadpis = document.getElementById('js-demo-titul');
    if (!nadpis) return;
    nadpis.textContent = 'Nový nadpis!';
    nadpis.style.color = '#dc2626';
    nadpis.style.fontSize = '28px';
  }

  function jsDemoDomReset() {
    const nadpis = document.getElementById('js-demo-titul');
    if (!nadpis) return;
    nadpis.textContent = 'Původní nadpis';
    nadpis.style.color = '';
    nadpis.style.fontSize = '';
  }

  function initJsDemoEvents() {
    const btn = document.getElementById('js-demo-event-btn');
    if (!btn || btn.dataset.bound) return;
    btn.dataset.bound = '1';
    const defaultText = 'Klikni!';
    btn.addEventListener('click', () => {
      btn.textContent = 'Kliknuto! 🎉';
    });
    btn.addEventListener('mouseover', () => {
      if (btn.textContent === defaultText) btn.textContent = 'Najíždíš…';
    });
    btn.addEventListener('mouseout', () => {
      if (btn.textContent === 'Najíždíš…') btn.textContent = defaultText;
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initJsDemoEvents();
  });
  Reveal.on('slidechanged', initJsDemoEvents);

  // ── Responzivní ukázky ───────────────────
  function setResponsiveFrame(mode) {
    const frame = document.getElementById('css-responsive-frame');
    const btnD = document.getElementById('resp-btn-desktop');
    const btnM = document.getElementById('resp-btn-mobile');
    if (!frame) return;
    const mobile = mode === 'mobile';
    frame.classList.toggle('frame-mobile', mobile);
    frame.classList.toggle('frame-desktop', !mobile);
    if (btnD) btnD.classList.toggle('active', !mobile);
    if (btnM) btnM.classList.toggle('active', mobile);
  }

  function setVizitkaFrame(mode) {
    const frame = document.getElementById('vizitka-preview-frame');
    const btnD = document.getElementById('viz-btn-desktop');
    const btnM = document.getElementById('viz-btn-mobile');
    if (!frame) return;
    const mobile = mode === 'mobile';
    frame.classList.toggle('viz-mobile', mobile);
    if (btnD) btnD.classList.toggle('active', !mobile);
    if (btnM) btnM.classList.toggle('active', mobile);
  }

  function setVizitkaLive(mode) {
    const frame = document.getElementById('vizitka-live-frame');
    const btnD = document.getElementById('viz-live-desktop');
    const btnM = document.getElementById('viz-live-mobile');
    if (!frame) return;
    const mobile = mode === 'mobile';
    frame.classList.toggle('viz-mobile', mobile);
    if (btnD) btnD.classList.toggle('active', !mobile);
    if (btnM) btnM.classList.toggle('active', mobile);
  }

  // ── Demo kalkulačka ──────────────────────
  function demoSecti() {
    const a = parseFloat(document.getElementById('demo-a').value) || 0;
    const b = parseFloat(document.getElementById('demo-b').value) || 0;
    const el = document.getElementById('demo-vysl');
    if (el) el.textContent = 'Výsledek: ' + (a + b);
  }

  // ── Demo vizitka (kapitola 4) ────────────
  let vizitkaTimer = null;
  function demoVizitka() {
    const btn = document.getElementById('vizitka-btn');
    const zprava = document.getElementById('vizitka-zprava');
    if (!btn || !zprava) return;

    if (vizitkaTimer) clearTimeout(vizitkaTimer);

    zprava.textContent = '📧 jan.novak@email.cz';
    zprava.classList.remove('vizitka-skryto');
    btn.textContent = 'Email zkopírován! ✅';
    btn.style.background = '#16a34a';

    vizitkaTimer = setTimeout(() => {
      btn.textContent = 'Kontaktuj mě';
      btn.style.background = '';
      zprava.textContent = '';
      zprava.classList.add('vizitka-skryto');
      vizitkaTimer = null;
    }, 3000);
  }
