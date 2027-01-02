    const LESSONS = [
      { file: 'index.html', title: 'HTML, CSS, JS', ids: ['html-karta', 'html-formular', 'html-tabulka', 'css-tlacitko', 'css-grid', 'css-flexbox', 'js-pocitadlo', 'js-ukoly', 'js-podminky', 'js-uloziste', 'vizitka'] },
      { file: 'index2.html', title: 'React', ids: ['react-komponenta', 'react-props', 'react-stav', 'react-formular', 'react-filtr', 'react-efekt', 'react-todo'] },
      { file: 'index3.html', title: 'Node.js a REST', ids: ['node-hello', 'node-moduly', 'node-soubory', 'node-http', 'node-express', 'express-filtr', 'node-sqlite'] },
      { file: 'index4.html', title: 'TypeScript', ids: ['ts-typy', 'ts-interface', 'ts-guard', 'ts-moduly', 'ts-union', 'ts-async'] },
      { file: 'index5.html', title: 'SQL / NoSQL', ids: ['sql-select', 'sql-where', 'sql-join', 'sql-agregace', 'sql-zapis', 'sql-node', 'nosql-dokumenty'] },
      { file: 'index6.html', title: 'NestJS + SQL', ids: ['nest-hello', 'nest-dto', 'nest-query', 'nest-parametr'] },
      { file: 'index7.html', title: 'DevOps', ids: ['docker-image', 'docker-ukazka', 'docker-compose', 'compose-ukazka', 'ci-workflow', 'ci-ukazka', 'nginx-proxy', 'nginx-ukazka', 'cloud-target'] },
      { file: 'index8.html', title: 'AWS', ids: ['aws-iam', 'aws-ecr', 'aws-task', 'aws-rds', 'aws-alb', 'aws-pipeline'] },
      { file: 'index9.html', title: 'Azure', ids: ['azure-group', 'azure-acr', 'azure-app', 'azure-vault', 'azure-db', 'azure-scale'] },
      { file: 'index10.html', title: 'C#, ASP.NET a Blazor', ids: ['cs-hello', 'cs-metody', 'cs-todo', 'cs-linq', 'aspnet-health', 'aspnet-todos', 'aspnet-detail', 'aspnet-azure', 'blazor-hello', 'blazor-counter'] },
      { file: 'index11.html', title: 'Web Components', ids: ['wc-pozdrav', 'wc-atributy', 'wc-shadow', 'wc-slot', 'wc-udalost', 'wc-karta', 'wc-ts-pozdrav', 'wc-ts-stitek', 'wc-ts-udalost', 'wc-ts-karta'] },
    ];

    const params = new URLSearchParams(location.search);
    const lesson = params.get('lesson') || '';
    const start = params.get('p') || '';

    let listReady = false;
    function renderList(active) {
      const box = document.getElementById('project-list');
      box.innerHTML = LESSONS.map((g) => {
        const open = g.ids.includes(active);
        const buttons = g.ids.map((id) => {
          const title = (window.CourseProjects[id] && window.CourseProjects[id].title) || id;
          return '<button type="button" class="proj-btn' + (id === active ? ' active' : '') + '" data-id="' + id + '">' + title + '</button>';
        }).join('');
        return '<section class="lesson-group' + (open ? '' : ' is-closed') + '"><button type="button" class="lesson-group-toggle" aria-expanded="' + (open ? 'true' : 'false') + '">' + g.title + '</button><div class="lesson-group-panel"><div class="lesson-group-inner"' + (open ? '' : ' inert') + '>' + buttons + '</div></div></section>';
      }).join('');
      box.querySelectorAll('.proj-btn').forEach((btn) => {
        btn.addEventListener('click', () => openProject(btn.getAttribute('data-id')));
      });
      box.querySelectorAll('.lesson-group-toggle').forEach((btn) => {
        btn.addEventListener('click', () => {
          const group = btn.closest('.lesson-group');
          const inner = group.querySelector('.lesson-group-inner');
          const closed = group.classList.toggle('is-closed');
          btn.setAttribute('aria-expanded', closed ? 'false' : 'true');
          inner.inert = closed;
        });
      });
      if (listReady) page.classList.add('is-ready');
      else {
        listReady = true;
        window.setTimeout(() => page.classList.add('is-ready'), 700);
      }
    }

    function openProject(id) {
      const root = document.getElementById('lab-root');
      if (root._lab && root._lab.destroy) root._lab.destroy();
      root._lab = null;
      root.dataset.labReady = '';
      root.setAttribute('data-lab', id);
      root.innerHTML = '';
      renderList(id);
      if (window.CourseLab) window.CourseLab.boot();
    }

    const page = document.querySelector('.lab-page');
    const side = document.getElementById('lab-side');
    const toggle = document.getElementById('lab-toggle');
    const SIDE_KEY = 'lab-side';
    function layoutEditors() {
      const root = document.getElementById('lab-root');
      if (root && root._lab && root._lab.layout) root._lab.layout();
      else if (root && root._lab && root._lab.editor) root._lab.editor.layout();
    }
    function syncToggle() {
      const collapsed = side.classList.contains('is-collapsed');
      toggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      toggle.textContent = collapsed ? 'Projekty' : 'Skrýt projekty';
      toggle.setAttribute('aria-label', collapsed ? 'Zobrazit projekty' : 'Skrýt projekty');
    }
    function reduceMotion() {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    function setSideCollapsed(collapsed, persist) {
      window.clearTimeout(side._closeTimer);
      side.classList.remove('is-opening', 'is-closing');
      if (collapsed) {
        if (!reduceMotion() && persist) side.classList.add('is-closing');
        page.classList.add('is-side-closed');
        const finishClose = () => {
          side.classList.add('is-collapsed');
          side.classList.remove('is-closing');
          syncToggle();
          layoutEditors();
        };
        if (!reduceMotion() && persist) side._closeTimer = window.setTimeout(finishClose, 220);
        else finishClose();
      } else {
        side.classList.remove('is-collapsed');
        page.classList.remove('is-side-closed');
        if (!reduceMotion() && persist) side.classList.add('is-opening');
        syncToggle();
        if (!reduceMotion() && persist) {
          window.setTimeout(() => side.classList.remove('is-opening'), 520);
        }
      }
      if (persist) {
        try { localStorage.setItem(SIDE_KEY, collapsed ? '1' : '0'); } catch (_) {}
      }
      requestAnimationFrame(layoutEditors);
      setTimeout(layoutEditors, 340);
    }
    toggle.addEventListener('click', () => {
      const closing = !side.classList.contains('is-collapsed') && !side.classList.contains('is-closing');
      setSideCollapsed(closing, true);
    });
    let startCollapsed = window.matchMedia('(max-width: 900px)').matches;
    try {
      const stored = localStorage.getItem(SIDE_KEY);
      if (stored === '1') startCollapsed = true;
      if (stored === '0' && !window.matchMedia('(max-width: 900px)').matches) startCollapsed = false;
    } catch (_) {}
    setSideCollapsed(startCollapsed, false);

    const themeBtn = document.getElementById('theme-toggle');
    function syncTheme() {
      const light = document.documentElement.getAttribute('data-theme') === 'light';
      const label = light ? 'Tmavý režim' : 'Světlý režim';
      if (window.KurzThemeMotion) window.KurzThemeMotion.setLabel(themeBtn, label);
      themeBtn.setAttribute('aria-label', label);
      themeBtn.setAttribute('aria-pressed', light ? 'true' : 'false');
    }
    function applyTheme(next) {
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('presentation-theme', next); } catch (_) {}
      syncTheme();
      if (window.monaco) {
        window.monaco.editor.setTheme(next === 'light' ? 'vs' : 'vs-dark');
      }
    }
    themeBtn.addEventListener('click', (event) => {
      const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      if (window.KurzThemeMotion) window.KurzThemeMotion.run(() => applyTheme(next), event);
      else applyTheme(next);
    });
    syncTheme();

    const preferred = start || ((LESSONS.find((g) => g.file === lesson) || LESSONS[0]).ids[0]);
    document.getElementById('lab-root').setAttribute('data-lab', preferred);
    renderList(preferred);

    fetch('/lab/health').then((r) => r.json()).then((h) => {
      document.getElementById('server-hint').textContent = !h.ok
        ? 'Server neodpovídá.'
        : h.serverRun === false
          ? 'Náhled HTML, React a SQL běží v prohlížeči. Node a C# spusť lokálně přes dotnet run.'
          : 'Server běží — Node, SQL, Nest i C# lze spustit.';
    }).catch(() => {
      document.getElementById('server-hint').textContent = 'Otevři kurz přes dotnet run, jinak Node a C# nespustíš.';
    });
