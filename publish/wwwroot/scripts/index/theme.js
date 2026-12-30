    (function () {
      try {
        var t = localStorage.getItem('presentation-theme');
        if (!t) t = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', t);
        var hl = document.getElementById('hljs-theme');
        if (hl) hl.href = t === 'light'
          ? 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-light.min.css'
          : 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-dark.min.css';
      } catch (e) {
        document.documentElement.setAttribute('data-theme', 'dark');
      }
    })();
  
