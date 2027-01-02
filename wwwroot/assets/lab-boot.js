/* Tlačítko laboratoře + načtení editoru do prezentace */
(function () {
  function addButton() {
    if (!document.querySelector('.home-open-btn')) {
      const home = document.createElement('a');
      home.className = 'home-open-btn';
      home.href = '/';
      home.textContent = 'Kurz';
      home.title = 'Zpět na seznam prezentací';
      document.body.appendChild(home);
    }
    if (document.querySelector('.lab-open-btn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lab-open-btn';
    btn.textContent = 'Laboratoř';
    btn.title = 'Otevřít editor s projekty';
    btn.addEventListener('click', () => {
      const file = location.pathname.split('/').pop() || '';
      const lesson = !file || file === 'index.html' ? 'index.html' : file;
      window.open('lab.html?lesson=' + encodeURIComponent(lesson), '_blank');
    });
    document.body.appendChild(btn);
  }

  function loadCss(href) {
    if (document.querySelector('link[href="' + href + '"]')) return;
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = href;
    document.head.appendChild(l);
  }

  function loadJs(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector('script[src="' + src + '"]')) {
        resolve();
        return;
      }
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.body.appendChild(s);
    });
  }

  addButton();
  loadCss('assets/ide.css?v=20270102c');
  loadCss('assets/controls.css?v=20261230m');
  loadJs('assets/projects.js?v=20270102g').then(() => loadJs('assets/ide.js?v=20270102g'));
})();
