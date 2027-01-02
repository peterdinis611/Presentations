/* Monaco laboratoř: strom složek, záložky, běh kódu */
(function () {
  const MONACO_BASE = 'https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/';
  const STORE_PREFIX = 'course-lab:';
  let monacoReady = null;
  let health = { ok: false };
  const instances = [];

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector('script[src="' + src + '"]');
      if (existing) {
        if (existing.dataset.loaded === '1') {
          resolve();
          return;
        }
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', () => reject(new Error('Nelze načíst ' + src)), { once: true });
        return;
      }
      const s = document.createElement('script');
      s.src = src;
      s.onload = () => {
        s.dataset.loaded = '1';
        resolve();
      };
      s.onerror = () => reject(new Error('Nelze načíst ' + src));
      document.head.appendChild(s);
    });
  }

  function ensureMonaco() {
    if (monacoReady) return monacoReady;
    monacoReady = new Promise((resolve, reject) => {
      window.MonacoEnvironment = {
        getWorkerUrl: function () {
          const blob = new Blob([
            "self.MonacoEnvironment={baseUrl:'" + MONACO_BASE + "'};",
            "importScripts('" + MONACO_BASE + "vs/base/worker/workerMain.js');",
          ], { type: 'text/javascript' });
          return URL.createObjectURL(blob);
        },
      };
      loadScript(MONACO_BASE + 'vs/loader.js').then(() => {
        window.require.config({ paths: { vs: MONACO_BASE + 'vs' } });
        window.require(['vs/editor/editor.main'], () => resolve(window.monaco));
      }).catch(reject);
    });
    return monacoReady;
  }

  function applyMonacoForState(state) {
    const monaco = window.monaco;
    if (!monaco || !monaco.languages?.typescript) return;
    const ts = monaco.languages.typescript;
    const opts = {
      allowNonTsExtensions: true,
      moduleResolution: ts.ModuleResolutionKind.NodeJs,
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2021,
      noEmit: true,
      esModuleInterop: true,
      allowJs: true,
      skipLibCheck: true,
      strict: false,
      isolatedModules: true,
    };
    const hasTsx = Object.keys(state.files).some((f) => f.endsWith('.tsx'));
    if (state.runtime === 'react' || hasTsx) {
      opts.jsx = ts.JsxEmit.React;
      opts.reactNamespace = 'React';
    }
    if (state.files['tsconfig.json']) {
      try {
        const cfg = JSON.parse(state.files['tsconfig.json']);
        if (cfg.compilerOptions) Object.assign(opts, cfg.compilerOptions);
      } catch (_) { /* ignore */ }
    }
    const noSemantics = state.runtime === 'nest' || state.runtime === 'aspnet' || state.runtime === 'dotnet';
    ts.typescriptDefaults.setCompilerOptions(opts);
    ts.javascriptDefaults.setCompilerOptions(opts);
    ts.typescriptDefaults.setDiagnosticsOptions({ noSemanticValidation: noSemantics, noSyntaxValidation: false });
    ts.javascriptDefaults.setDiagnosticsOptions({ noSemanticValidation: noSemantics, noSyntaxValidation: false });
  }

  function detectLang(file) {
    if (file.endsWith('.html')) return 'html';
    if (file.endsWith('.css')) return 'css';
    if (file.endsWith('.json')) return 'json';
    if (file.endsWith('.yml') || file.endsWith('.yaml')) return 'yaml';
    if (file.endsWith('.sql')) return 'sql';
    if (file === 'Dockerfile' || file.endsWith('/Dockerfile')) return 'dockerfile';
    if (file.endsWith('.conf')) return 'plaintext';
    if (file.endsWith('.ts') || file.endsWith('.tsx')) return 'typescript';
    if (file.endsWith('.cs')) return 'csharp';
    if (file.endsWith('.razor') || file.endsWith('.cshtml')) return 'razor';
    if (file.endsWith('.csproj')) return 'xml';
    if (file.endsWith('.md') || file.endsWith('.txt')) return 'plaintext';
    return 'javascript';
  }

  function cloneProject(id) {
    const src = window.CourseProjects[id];
    if (!src) throw new Error('Neznámý projekt ' + id);
    return {
      id,
      title: src.title,
      runtime: src.runtime,
      entry: src.entry,
      preview: src.preview !== false && (src.runtime === 'web' || src.runtime === 'react' || src.runtime === 'sql'),
      server: Boolean(src.server) || src.runtime === 'aspnet',
      probe: src.probe || (src.runtime === 'aspnet' ? '/health' : '/todos'),
      folders: (src.folders || []).slice(),
      files: Object.assign({}, src.files),
      open: [src.entry && src.files[src.entry] != null ? src.entry : Object.keys(src.files)[0]],
      active: src.entry && src.files[src.entry] != null ? src.entry : Object.keys(src.files)[0],
      collapsed: {},
    };
  }

  function safeName(name) {
    return typeof name === 'string'
      && name
      && name !== '__proto__'
      && name !== 'constructor'
      && name !== 'prototype'
      && !name.includes('..')
      && !name.includes('\0');
  }

  function safeMap(input) {
    const out = Object.create(null);
    if (!input || typeof input !== 'object') return out;
    Object.keys(input).forEach((key) => {
      if (!safeName(key)) return;
      if (typeof input[key] === 'string') out[key] = input[key];
    });
    return out;
  }

  function safeList(input) {
    return Array.isArray(input) ? input.filter(safeName) : [];
  }

  function loadState(id) {
    try {
      const raw = localStorage.getItem(STORE_PREFIX + id);
      if (!raw) return cloneProject(id);
      const saved = JSON.parse(raw);
      const base = cloneProject(id);
      const savedFiles = safeMap(saved.files);
      base.files = Object.assign(Object.create(null), base.files, savedFiles);
      Object.keys(cloneProject(id).files).forEach((name) => {
        if (base.files[name] == null || base.files[name] === '') {
          const starter = cloneProject(id).files[name];
          if (starter) base.files[name] = starter;
        }
      });
      const folders = safeList(saved.folders);
      base.folders = folders.length ? folders : base.folders;
      const open = safeList(saved.open);
      base.open = open.length ? open : base.open;
      base.active = safeName(saved.active) && base.files[saved.active] != null ? saved.active : base.active;
      base.collapsed = saved.collapsed && typeof saved.collapsed === 'object' ? safeMapFlags(saved.collapsed) : {};
      return base;
    } catch (_) {
      return cloneProject(id);
    }
  }

  function safeMapFlags(input) {
    const out = Object.create(null);
    Object.keys(input).forEach((key) => {
      if (safeName(key)) out[key] = Boolean(input[key]);
    });
    return out;
  }

  function saveState(state) {
    localStorage.setItem(STORE_PREFIX + state.id, JSON.stringify({
      files: state.files,
      folders: state.folders,
      open: state.open,
      active: state.active,
      collapsed: state.collapsed,
    }));
  }

  function parentDir(file) {
    const i = file.lastIndexOf('/');
    return i === -1 ? '' : file.slice(0, i);
  }

  function joinPath(dir, name) {
    return dir ? dir + '/' + name : name;
  }

  function allFolders(state) {
    const set = new Set(state.folders);
    Object.keys(state.files).forEach((f) => {
      let dir = parentDir(f);
      while (dir) {
        set.add(dir);
        dir = parentDir(dir);
      }
    });
    return Array.from(set).sort();
  }

  function listChildren(state, dir) {
    const folders = allFolders(state).filter((f) => parentDir(f) === dir);
    const files = Object.keys(state.files).filter((f) => parentDir(f) === dir).sort();
    return { folders: folders.sort(), files };
  }

  function dirnameOfActive(state) {
    return parentDir(state.active || '') || '';
  }

  async function api(path, opts) {
    const res = await fetch(path, opts);
    const text = await res.text();
    let data;
    try { data = JSON.parse(text); } catch (_) { data = { ok: res.ok, stdout: text }; }
    if (res.status === 429) {
      return { ok: false, stderr: (data && (data.error || data.stderr)) || 'Příliš mnoho požadavků. Zkus to za chvíli.' };
    }
    if (res.status === 403 || res.status === 400) {
      return Object.assign({ ok: false, stderr: (data && (data.error || data.stderr)) || text }, data);
    }
    return data;
  }

  async function checkHealth() {
    try {
      health = await api('/lab/health');
    } catch (_) {
      health = { ok: false };
    }
    return health;
  }

  function serverRunEnabled() {
    return Boolean(health && health.ok && health.serverRun !== false);
  }

  function resolveLocal(fromFile, href) {
    if (!href || href.startsWith('http') || href.startsWith('data:') || href.startsWith('//')) return null;
    const clean = href.split('?')[0].split('#')[0].replace(/^\.\//, '');
    if (clean.startsWith('/')) return clean.slice(1);
    const base = parentDir(fromFile);
    const parts = (base ? base.split('/') : []).concat(clean.split('/'));
    const out = [];
    parts.forEach((p) => {
      if (!p || p === '.') return;
      if (p === '..') out.pop();
      else out.push(p);
    });
    return out.join('/');
  }

  let babelReady = null;

  async function ensureBabel() {
    if (window.Babel && typeof window.Babel.transform === 'function') return;
    if (!babelReady) {
      babelReady = (async () => {
        const src = 'https://cdn.jsdelivr.net/npm/@babel/standalone@7.26.4/babel.min.js';
        const existing = document.querySelector('script[src="' + src + '"]');
        if (existing) existing.remove();
        const define = window.define;
        try {
          if (define) window.define = undefined;
          await loadScript(src);
        } finally {
          if (define) window.define = define;
        }
        if (!window.Babel || typeof window.Babel.transform !== 'function') {
          throw new Error('Překladač TypeScriptu se nenačetl');
        }
      })();
    }
    await babelReady;
  }

  function compileWebScript(path, source) {
    if (!path.endsWith('.ts') && !path.endsWith('.tsx')) return String(source);
    const compiled = window.Babel.transform(String(source), {
      filename: path,
      presets: ['typescript'],
    }).code;
    return compiled || '';
  }

  async function buildWebSrcDoc(state) {
    const entry = state.files['index.html'] != null ? 'index.html' : state.entry;
    let html = state.files[entry] || '<p>Chybí index.html</p>';
    const needsTs = Object.keys(state.files).some((f) => f.endsWith('.ts') || f.endsWith('.tsx'))
      || /<script\b[^>]*src=["'][^"']+\.tsx?["']/i.test(html);
    if (needsTs) await ensureBabel();
    html = html.replace(/<link\b[^>]*href=["']([^"']+)["'][^>]*>/gi, (full, href) => {
      const path = resolveLocal(entry, href);
      if (path && state.files[path] != null && path.endsWith('.css')) {
        return '<style>\n' + state.files[path] + '\n</style>';
      }
      return full;
    });
    const scriptErrors = [];
    html = html.replace(/<script\b[^>]*src=["']([^"']+)["'][^>]*>\s*<\/script>/gi, (full, src) => {
      const path = resolveLocal(entry, src);
      if (path && state.files[path] != null) {
        try {
          const code = compileWebScript(path, state.files[path]);
          return '<script>\n' + String(code).replace(/<\/script/gi, '<\\/script') + '\n<\/script>';
        } catch (err) {
          scriptErrors.push(path + ': ' + (err && err.message ? err.message : String(err)));
          return '';
        }
      }
      return full;
    });
    if (scriptErrors.length) {
      html = '<pre style="color:#b91c1c;padding:16px;white-space:pre-wrap;">' + scriptErrors.join('\n').replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</pre>';
    }
    const hook = `<script>
      (function () {
        const send = (type, args) => parent.postMessage({ labConsole: true, type, args: args.map(String) }, '*');
        ['log','info','warn','error'].forEach((k) => {
          const orig = console[k].bind(console);
          console[k] = function () { send(k, Array.from(arguments)); orig.apply(console, arguments); };
        });
        window.addEventListener('error', (e) => send('error', [e.message]));
      })();
    <\/script>`;
    if (html.includes('</head>')) html = html.replace('</head>', hook + '</head>');
    else html = hook + html;
    return html;
  }

  function resolveModule(fromFile, spec, files) {
    if (spec === 'react' || spec === 'react-dom' || spec === 'react-dom/client' || spec === 'react/jsx-runtime') return spec;
    const base = spec.startsWith('.') ? resolveLocal(fromFile, spec) : spec.replace(/^\//, '');
    const candidates = [base, base + '.tsx', base + '.ts', base + '.jsx', base + '.js', base + '.css', base + '/index.tsx', base + '/index.ts', base + '/index.js'];
    return candidates.find((c) => files[c] != null) || null;
  }

  async function ensureReactLibs() {
    await ensureBabel();
    if (!window.React) await loadScript('https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.development.js');
    if (!window.ReactDOM) await loadScript('https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.development.js');
  }

  async function buildReactSrcDoc(state) {
    await ensureReactLibs();
    const files = state.files;
    const css = Object.keys(files).filter((f) => f.endsWith('.css')).map((f) => files[f]).join('\n');
    const payload = JSON.stringify(files).replace(/</g, '\\u003c');
    return `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <style>${css}</style>
  <script>
    (function () {
      const send = (type, args) => parent.postMessage({ labConsole: true, type, args: args.map(String) }, '*');
      ['log','info','warn','error'].forEach((k) => {
        const orig = console[k].bind(console);
        console[k] = function () { send(k, Array.from(arguments)); orig.apply(console, arguments); };
      });
      window.addEventListener('error', (e) => send('error', [e.message]));
    })();
  <\/script>
  <script src="https://cdn.jsdelivr.net/npm/@babel/standalone@7.26.4/babel.min.js"><\/script>
  <script src="https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.development.js"><\/script>
  <script src="https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.development.js"><\/script>
</head>
<body>
  <div id="root"></div>
  <script>
    const FILES = ${payload};
    const cache = {};
    function resolve(from, spec) {
      if (['react','react-dom','react-dom/client','react/jsx-runtime'].includes(spec)) return spec;
      const fromDir = from.includes('/') ? from.slice(0, from.lastIndexOf('/')) : '';
      function join(a, b) {
        const parts = (a ? a.split('/') : []).concat(b.replace(/^\\.\\//, '').split('/'));
        const out = [];
        parts.forEach((p) => { if (!p || p === '.') return; if (p === '..') out.pop(); else out.push(p); });
        return out.join('/');
      }
      const base = spec.startsWith('.') ? join(fromDir, spec) : spec;
      const cands = [base, base+'.tsx', base+'.ts', base+'.jsx', base+'.js', base+'.css', base+'/index.tsx', base+'/index.ts'];
      return cands.find((c) => FILES[c] != null) || null;
    }
    function req(from, spec) {
      const id = resolve(from, spec);
      if (!id) throw new Error('Nelze najít modul ' + spec + ' z ' + from);
      if (id === 'react') return window.React;
      if (id === 'react-dom' || id === 'react-dom/client') return window.ReactDOM;
      if (id === 'react/jsx-runtime') {
        return { jsx: window.React.createElement, jsxs: window.React.createElement, Fragment: window.React.Fragment };
      }
      if (cache[id]) return cache[id].exports;
      if (id.endsWith('.css')) { cache[id] = { exports: {} }; return cache[id].exports; }
      const module = { exports: {} };
      cache[id] = module;
      const compiled = Babel.transform(FILES[id], {
        filename: id,
        presets: [['typescript', { isTSX: true, allExtensions: true }], 'react'],
        plugins: ['transform-modules-commonjs'],
      }).code;
      const fn = new Function('require', 'module', 'exports', compiled);
      fn((s) => req(id, s), module, module.exports);
      return module.exports;
    }
    try {
      const entry = FILES['src/main.tsx'] != null ? 'src/main.tsx' : (FILES['src/main.jsx'] != null ? 'src/main.jsx' : 'src/main.js');
      req('', './' + entry);
    } catch (err) {
      document.body.innerHTML = '<pre style="color:#b91c1c;padding:16px;white-space:pre-wrap;">' + String(err && err.stack || err).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</pre>';
      console.error(err);
    }
  <\/script>
</body>
</html>`;
  }

  function renderSql(target, result) {
    if (!result.ok) {
      target.innerHTML = '<p>' + escapeHtml(result.stderr || result.error || 'SQL chyba') + '</p>';
      return;
    }
    const blocks = (result.results || []).map((r) => {
      if (r.rows) {
        if (!r.rows.length) return '<p><code>' + escapeHtml(r.sql) + '</code><br/>0 řádků</p>';
        const cols = Object.keys(r.rows[0]);
        const head = cols.map((c) => '<th>' + escapeHtml(c) + '</th>').join('');
        const body = r.rows.map((row) => '<tr>' + cols.map((c) => '<td>' + escapeHtml(row[c]) + '</td>').join('') + '</tr>').join('');
        return '<p><code>' + escapeHtml(r.sql) + '</code></p><table><thead><tr>' + head + '</tr></thead><tbody>' + body + '</tbody></table>';
      }
      return '<p><code>' + escapeHtml(r.sql) + '</code><br/>změny: ' + r.changes + '</p>';
    });
    target.innerHTML = (result.queryFile ? '<p>Soubor: ' + escapeHtml(result.queryFile) + '</p>' : '') + blocks.join('');
  }

  function escapeHtml(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  async function runSqlBrowser(state) {
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.11.0/sql-wasm.js');
    const SQL = await window.initSqlJs({
      locateFile: (f) => 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.11.0/' + f,
    });
    const db = new SQL.Database();
    const names = Object.keys(state.files).filter((n) => n.endsWith('.sql')).sort();
    const setup = names.filter((n) => /schema|seed|init/i.test(n));
    const queryName = state.active && state.active.endsWith('.sql')
      ? state.active
      : names.find((n) => !setup.includes(n));
    setup.forEach((n) => { if (n !== queryName) db.exec(state.files[n] || ''); });
    const sql = state.files[queryName] || '';
    const statements = sql.split(';').map((s) => s.replace(/--.*$/gm, '').trim()).filter(Boolean);
    const results = [];
    statements.forEach((stmt) => {
      if (/^(select|with|pragma|explain)\b/i.test(stmt)) {
        const res = db.exec(stmt);
        const rows = [];
        if (res[0]) {
          res[0].values.forEach((vals) => {
            const row = {};
            res[0].columns.forEach((c, i) => { row[c] = vals[i]; });
            rows.push(row);
          });
        }
        results.push({ sql: stmt, rows });
      } else {
        db.run(stmt);
        results.push({ sql: stmt, changes: db.getRowsModified() });
      }
    });
    db.close();
    return { ok: true, queryFile: queryName, results };
  }

  function Lab(root, projectId, opts) {
    this.root = root;
    this.opts = opts || {};
    this.state = loadState(projectId);
    this.models = {};
    this.editor = null;
    this.runId = null;
    this.mount();
  }

  Lab.prototype.destroy = function () {
    this.alive = false;
    this.readyForSave = false;
    this.syncActive();
    saveState(this.state);
    if (this._msg) window.removeEventListener('message', this._msg);
    Object.keys(this.models).forEach((k) => {
      try { this.models[k].dispose(); } catch (_) {}
    });
    this.models = {};
    if (this.editor) {
      try { this.editor.dispose(); } catch (_) {}
      this.editor = null;
    }
  };

  Lab.prototype.mount = function () {
    this.alive = true;
    const preview = this.state.preview;
    this.root.innerHTML = '';
    this.shell = document.createElement('div');
    this.shell.className = 'lab-shell' + (preview ? '' : ' no-preview');
    this.shell.setAttribute('data-pane', 'code');
    this.shell.innerHTML = `
      <div class="lab-toolbar">
        <span class="lab-brand">Laboratoř</span>
        <span class="lab-project-name"></span>
        <button type="button" class="lab-btn" data-act="file">+ soubor</button>
        <button type="button" class="lab-btn" data-act="folder">+ složka</button>
        <button type="button" class="lab-btn" data-act="reset">Obnovit</button>
        <button type="button" class="lab-btn run" data-act="run">Spustit</button>
        <button type="button" class="lab-btn" data-act="full">Celá obrazovka</button>
        <span class="lab-status">připravuji editor…</span>
      </div>
      <div class="lab-panes" role="tablist" aria-label="Zobrazení dílny">
        <button type="button" class="lab-pane-btn" role="tab" data-pane="files" aria-selected="false">Soubory</button>
        <button type="button" class="lab-pane-btn is-active" role="tab" data-pane="code" aria-selected="true">Kód</button>
        <button type="button" class="lab-pane-btn" role="tab" data-pane="preview" aria-selected="false">Náhled</button>
        <button type="button" class="lab-pane-btn" role="tab" data-pane="console" aria-selected="false">Konzole</button>
      </div>
      <aside class="lab-tree">
        <div class="lab-tree-head"><span>Projekt</span></div>
        <div class="lab-tree-body"></div>
      </aside>
      <div class="lab-editor-col">
        <div class="lab-tabs"></div>
        <div class="lab-monaco"></div>
      </div>
      <div class="lab-preview">
        <div class="lab-preview-bar">Náhled</div>
        <iframe title="Náhled" sandbox="allow-scripts allow-same-origin"></iframe>
        <div class="lab-sql-out" hidden></div>
      </div>
      <div class="lab-console">
        <div class="lab-console-bar">Konzole</div>
        <pre></pre>
      </div>
    `;
    this.root.appendChild(this.shell);
    this.shell.classList.add('is-entering');
    window.setTimeout(() => {
      if (!this.shell) return;
      this.shell.classList.remove('is-entering');
      this.shell.classList.add('is-ready');
    }, 640);
    this.els = {
      name: this.shell.querySelector('.lab-project-name'),
      status: this.shell.querySelector('.lab-status'),
      tree: this.shell.querySelector('.lab-tree-body'),
      tabs: this.shell.querySelector('.lab-tabs'),
      monaco: this.shell.querySelector('.lab-monaco'),
      iframe: this.shell.querySelector('iframe'),
      sql: this.shell.querySelector('.lab-sql-out'),
      console: this.shell.querySelector('.lab-console pre'),
    };
    this.els.name.textContent = this.state.title;
    this.shell.addEventListener('click', (e) => {
      const paneBtn = e.target.closest('[data-pane]');
      if (paneBtn && paneBtn.classList.contains('lab-pane-btn')) {
        this.setPane(paneBtn.getAttribute('data-pane'));
        return;
      }
      const btn = e.target.closest('[data-act]');
      if (!btn) return;
      const act = btn.getAttribute('data-act');
      if (act === 'run') this.run();
      if (act === 'file') this.addFile();
      if (act === 'folder') this.addFolder();
      if (act === 'reset') this.reset();
      if (act === 'full') this.toggleFull();
    });
    this.shell.addEventListener('keydown', (e) => e.stopPropagation(), true);
    this.shell.addEventListener('keyup', (e) => e.stopPropagation(), true);
    this.paintTree();
    this.paintTabs();
    this.bindConsole();
    ensureMonaco().then((monaco) => this.initEditor(monaco)).catch((err) => {
      this.setStatus(String(err.message || err), 'err');
    });
  };

  Lab.prototype.bindConsole = function () {
    if (this._msg) window.removeEventListener('message', this._msg);
    this._msg = (ev) => {
      if (!ev.data || !ev.data.labConsole) return;
      this.log((ev.data.type === 'error' ? '✖ ' : '') + (ev.data.args || []).join(' '));
    };
    window.addEventListener('message', this._msg);
  };

  Lab.prototype.setStatus = function (text, kind) {
    this.els.status.textContent = text;
    this.els.status.className = 'lab-status' + (kind ? ' ' + kind : '');
    if (text === 'spouštím…') this.els.status.classList.add('is-busy');
  };

  Lab.prototype.markFresh = function (el) {
    if (!el) return;
    el.classList.remove('is-fresh');
    void el.offsetWidth;
    el.classList.add('is-fresh');
  };

  Lab.prototype.log = function (line) {
    this.els.console.textContent += (this.els.console.textContent ? '\n' : '') + line;
    this.els.console.scrollTop = this.els.console.scrollHeight;
    this.markFresh(this.els.console);
  };

  Lab.prototype.clearConsole = function () {
    this.els.console.textContent = '';
  };

  Lab.prototype.paintTree = function () {
    const state = this.state;
    const html = [];
    const walk = (dir, depth) => {
      const kids = listChildren(state, dir);
      kids.folders.forEach((folder) => {
        const name = folder.split('/').pop();
        const collapsed = Boolean(state.collapsed[folder]);
        html.push('<button type="button" class="lab-node folder lab-indent-' + Math.min(depth, 4) + '" data-folder="' + folder + '" aria-expanded="' + (collapsed ? 'false' : 'true') + '"><span class="lab-node-mark" aria-hidden="true">' + (collapsed ? '▸' : '▾') + '</span><span class="lab-node-name">' + name + '</span></button>');
        if (!collapsed) walk(folder, depth + 1);
      });
      kids.files.forEach((file) => {
        const name = file.split('/').pop();
        html.push('<button type="button" class="lab-node lab-indent-' + Math.min(depth, 4) + (file === state.active ? ' active' : '') + '" data-file="' + file + '"><span class="lab-node-mark" aria-hidden="true">·</span><span class="lab-node-name">' + name + '</span></button>');
      });
    };
    walk('', 0);
    this.els.tree.innerHTML = html.join('');
    this.els.tree.querySelectorAll('[data-file]').forEach((btn) => {
      btn.addEventListener('click', () => this.openFile(btn.getAttribute('data-file')));
    });
    this.els.tree.querySelectorAll('[data-folder]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const folder = btn.getAttribute('data-folder');
        state.collapsed[folder] = !state.collapsed[folder];
        this.paintTree();
        saveState(state);
      });
    });
  };

  Lab.prototype.paintTabs = function () {
    const state = this.state;
    this.els.tabs.innerHTML = state.open.map((f) => {
      return '<button type="button" class="lab-tab' + (f === state.active ? ' active' : '') + '" data-tab="' + f + '">' + f.split('/').pop() + '<span class="x" data-close="' + f + '">×</span></button>';
    }).join('');
    this.els.tabs.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const close = e.target.getAttribute('data-close');
        if (close) {
          e.stopPropagation();
          this.closeTab(close);
          return;
        }
        this.openFile(btn.getAttribute('data-tab'));
      });
    });
  };

  Lab.prototype.initEditor = function (monaco) {
    applyMonacoForState(this.state);
    const dark = (document.documentElement.getAttribute('data-theme') || 'dark') !== 'light';
    monaco.editor.setTheme(dark ? 'vs-dark' : 'vs');
    this.editor = monaco.editor.create(this.els.monaco, {
      value: '',
      language: 'javascript',
      automaticLayout: true,
      minimap: { enabled: Boolean(this.opts.full) },
      fontSize: this.opts.compact ? 12 : 13,
      fontFamily: 'JetBrains Mono, monospace',
      scrollBeyondLastLine: false,
      tabSize: 2,
      wordWrap: 'on',
    });
    this.editor.onDidChangeModelContent(() => {
      if (!this.alive || !this.readyForSave) return;
      const model = this.editor.getModel();
      if (!model) return;
      const file = this.state.active;
      this.state.files[file] = model.getValue();
      saveState(this.state);
    });
    this.editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => this.run());
    this.openFile(this.state.active);
    this.readyForSave = true;
    this.setStatus(serverRunEnabled() ? 'server připraven' : 'běh v prohlížeči', serverRunEnabled() ? 'ok' : '');
    if (this.state.runtime === 'web' || this.state.runtime === 'react' || this.state.runtime === 'sql') this.run();
  };

  Lab.prototype.openFile = function (file) {
    if (this.state.files[file] == null) return;
    this.syncActive();
    this.state.active = file;
    if (!this.state.open.includes(file)) this.state.open.push(file);
    saveState(this.state);
    this.paintTree();
    this.paintTabs();
    if (!this.editor) return;
    const monaco = window.monaco;
    if (!this.models[file]) {
      this.models[file] = monaco.editor.createModel(
        this.state.files[file],
        detectLang(file),
        monaco.Uri.parse('inmemory://lab/' + this.state.id + '/' + file)
      );
    } else if (this.models[file].getValue() !== this.state.files[file]) {
      this.models[file].setValue(this.state.files[file]);
    }
    this.editor.setModel(this.models[file]);
    this.editor.layout();
    if (window.matchMedia('(max-width: 1099px), (max-height: 619px)').matches) this.setPane('code');
  };

  Lab.prototype.syncActive = function () {
    if (!this.editor || !this.state.active) return;
    const model = this.editor.getModel();
    if (!model || this.models[this.state.active] !== model) return;
    this.state.files[this.state.active] = model.getValue();
  };

  Lab.prototype.closeTab = function (file) {
    this.state.open = this.state.open.filter((f) => f !== file);
    if (!this.state.open.length) this.state.open = [Object.keys(this.state.files)[0]];
    if (this.state.active === file) this.openFile(this.state.open[this.state.open.length - 1]);
    else this.paintTabs();
    saveState(this.state);
  };

  Lab.prototype.addFile = function () {
    const dir = dirnameOfActive(this.state);
    const name = window.prompt('Název souboru (můžeš napsat i složka/soubor.js)', dir ? dir + '/novy.js' : 'novy.js');
    if (!name) return;
    const path = name.replace(/^\/+/, '');
    if (this.state.files[path] != null) {
      this.openFile(path);
      return;
    }
    this.state.files[path] = '';
    let folder = parentDir(path);
    while (folder) {
      if (!this.state.folders.includes(folder)) this.state.folders.push(folder);
      folder = parentDir(folder);
    }
    saveState(this.state);
    this.openFile(path);
  };

  Lab.prototype.addFolder = function () {
    const name = window.prompt('Název složky', 'nova-slozka');
    if (!name) return;
    const path = name.replace(/^\/+|\/+$/g, '');
    if (!this.state.folders.includes(path)) this.state.folders.push(path);
    saveState(this.state);
    this.paintTree();
  };

  Lab.prototype.reset = function () {
    if (!window.confirm('Obnovit výchozí soubory tohoto úkolu? Tvoje úpravy v tomto projektu se smažou.')) return;
    localStorage.removeItem(STORE_PREFIX + this.state.id);
    Object.keys(this.models).forEach((k) => this.models[k].dispose());
    this.models = {};
    this.state = cloneProject(this.state.id);
    applyMonacoForState(this.state);
    this.paintTree();
    this.paintTabs();
    this.openFile(this.state.active);
    this.run();
  };

  Lab.prototype.setPane = function (pane) {
    if (!pane) return;
    this.shell.setAttribute('data-pane', pane);
    this.shell.querySelectorAll('.lab-pane-btn').forEach((btn) => {
      const on = btn.getAttribute('data-pane') === pane;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (pane === 'code' && this.editor) this.editor.layout();
  };

  Lab.prototype.toggleFull = function () {
    const on = !this.shell.classList.contains('is-full');
    this.shell.classList.toggle('is-full', on);
    document.body.classList.toggle('lab-full-open', on);
    let overlay = document.querySelector('.lab-overlay');
    if (on) {
      if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'lab-overlay';
        document.body.appendChild(overlay);
      }
      overlay.onclick = () => this.toggleFull();
      if (window.Reveal) window.Reveal.configure({ keyboard: false });
    } else {
      if (overlay) overlay.remove();
      if (window.Reveal) window.Reveal.configure({ keyboard: true });
    }
    if (this.editor) this.editor.layout();
  };

  Lab.prototype.layout = function () {
    if (this.editor) this.editor.layout();
  };

  Lab.prototype.run = async function () {
    this.syncActive();
    saveState(this.state);
    this.clearConsole();
    this.setStatus('spouštím…');
    const runtime = this.state.runtime;
    const runBtn = this.shell.querySelector('[data-act="run"]');
    this.shell.classList.add('is-running');
    if (runBtn) runBtn.classList.add('is-running');
    try {
      if (runtime === 'web') {
        this.els.sql.hidden = true;
        this.els.iframe.hidden = false;
        this.els.iframe.srcdoc = await buildWebSrcDoc(this.state);
        const hasTs = Object.keys(this.state.files).some((f) => f.endsWith('.ts') || f.endsWith('.tsx'));
        this.setStatus(hasTs ? 'náhled HTML/CSS/TS' : 'náhled HTML/CSS/JS', 'ok');
        this.markFresh(this.els.iframe);
        return;
      }
      if (runtime === 'react') {
        this.els.sql.hidden = true;
        this.els.iframe.hidden = false;
        this.els.iframe.srcdoc = await buildReactSrcDoc(this.state);
        this.setStatus('náhled React', 'ok');
        this.markFresh(this.els.iframe);
        return;
      }
      if (runtime === 'sql') {
        this.els.iframe.hidden = true;
        this.els.sql.hidden = false;
        let result;
        if (serverRunEnabled()) {
          result = await api('/lab/run', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ runtime: 'sql', files: this.state.files, activeFile: this.state.active }),
          });
        } else {
          result = await runSqlBrowser(this.state);
        }
        renderSql(this.els.sql, result);
        this.setStatus(result.ok ? 'SQL hotovo' : 'SQL chyba', result.ok ? 'ok' : 'err');
        this.markFresh(this.els.sql);
        if (!result.ok) this.log(result.stderr || result.error || 'chyba');
        return;
      }

      if (!serverRunEnabled()) {
        this.setStatus('jen lokálně', 'err');
        this.log('Node, Express, Nest i C# se na veřejném kurzu nespouští.\nOtevři kurz lokálně: dotnet run\nPak http://127.0.0.1:8780/\nNode projekty navíc potřebují Node.js, C# nainstalované .NET SDK.');
        return;
      }

      if (this.runId) {
        await api('/lab/stop', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ runId: this.runId }),
        });
        this.runId = null;
      }

      const result = await api('/lab/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          runtime,
          files: this.state.files,
          entry: this.state.entry,
          server: this.state.server,
        }),
      });
      if (result.stdout) this.log(result.stdout.trimEnd());
      if (result.stderr) this.log(result.stderr.trimEnd());
      if (result.url && result.runId) {
        this.runId = result.runId;
        this.log('\nAPI: ' + result.url);
        const probePath = this.state.probe || '/todos';
        const probe = await api('/lab/proxy/' + result.runId + probePath);
        const probeText = probe && typeof probe.stdout === 'string' && Object.keys(probe).every((key) => key === 'ok' || key === 'stdout')
          ? probe.stdout
          : JSON.stringify(probe, null, 2);
        this.log('GET ' + probePath + ' →\n' + probeText);
        this.setStatus('server běží', 'ok');
      } else {
        this.setStatus(result.ok ? 'hotovo' : 'chyba', result.ok ? 'ok' : 'err');
      }
    } catch (err) {
      this.setStatus('chyba', 'err');
      this.log(String(err && err.stack || err));
    } finally {
      this.shell.classList.remove('is-running');
      if (runBtn) runBtn.classList.remove('is-running');
    }
  };

  function mountAll() {
    document.querySelectorAll('[data-lab]').forEach((el) => {
      if (el.dataset.labReady) return;
      el.dataset.labReady = '1';
      const lab = new Lab(el, el.getAttribute('data-lab'), {
        compact: el.classList.contains('lab-embed'),
        full: Boolean(el.closest('.lab-page')),
      });
      el._lab = lab;
      instances.push(lab);
    });
  }

  function layoutAll() {
    instances.forEach((lab) => lab.layout());
  }

  async function boot() {
    await checkHealth();
    mountAll();
    if (window.Reveal) {
      const replayLabSlide = (slide) => {
        layoutAll();
        if (!slide || !slide.classList.contains('lab-slide')) return;
        const shell = slide.querySelector('.lab-shell');
        if (!shell) return;
        shell.classList.remove('is-entering');
        void shell.offsetWidth;
        shell.classList.add('is-entering');
        window.setTimeout(() => shell.classList.remove('is-entering'), 640);
      };
      window.Reveal.on('slidechanged', (event) => replayLabSlide(event.currentSlide));
      window.Reveal.on('ready', () => replayLabSlide(window.Reveal.getCurrentSlide()));
    }
    window.addEventListener('resize', layoutAll);
  }

  window.CourseLab = { boot, layoutAll, checkHealth };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
