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
    ];

    const params = new URLSearchParams(location.search);
    const lesson = params.get('lesson') || '';
    const start = params.get('p') || '';

    function renderList(active) {
      const box = document.getElementById('project-list');
      box.innerHTML = LESSONS.map((g) => {
        const buttons = g.ids.map((id) => {
          const title = (window.CourseProjects[id] && window.CourseProjects[id].title) || id;
          return '<button type="button" class="proj-btn' + (id === active ? ' active' : '') + '" data-id="' + id + '">' + title + '</button>';
        }).join('');
        return '<div class="lesson-group"><h2>' + g.title + '</h2>' + buttons + '</div>';
      }).join('');
      box.querySelectorAll('.proj-btn').forEach((btn) => {
        btn.addEventListener('click', () => openProject(btn.getAttribute('data-id')));
      });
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

    const side = document.getElementById('lab-side');
    const toggle = document.getElementById('lab-toggle');
    function syncToggle() {
      const collapsed = side.classList.contains('is-collapsed');
      toggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      toggle.textContent = collapsed ? 'Projekty ▸' : 'Projekty ▾';
    }
    toggle.addEventListener('click', () => {
      side.classList.toggle('is-collapsed');
      syncToggle();
    });
    if (window.matchMedia('(max-width: 900px)').matches) {
      side.classList.add('is-collapsed');
    }
    syncToggle();

    const preferred = start || ((LESSONS.find((g) => g.file === lesson) || LESSONS[0]).ids[0]);
    document.getElementById('lab-root').setAttribute('data-lab', preferred);
    renderList(preferred);

    fetch('/lab/health').then((r) => r.json()).then((h) => {
      document.getElementById('server-hint').textContent = h.ok
        ? 'Server běží — Node, SQL, Nest i C# lze spustit.'
        : 'Server neodpovídá.';
    }).catch(() => {
      document.getElementById('server-hint').textContent = 'Otevři kurz přes dotnet run, jinak Node a C# nespustíš.';
    });
  
