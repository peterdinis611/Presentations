(function () {
  var btn = document.getElementById('theme-toggle');
  function apply(theme) {
    var next = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('presentation-theme', next);
    if (btn) {
      var light = next === 'light';
      btn.textContent = light ? '🌙' : '☀️';
      btn.title = light ? 'Tmavý režim' : 'Světlý režim';
      btn.setAttribute('aria-label', btn.title);
    }
  }
  apply(document.documentElement.getAttribute('data-theme') || 'light');
  if (btn) {
    btn.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme') || 'light';
      apply(cur === 'light' ? 'dark' : 'light');
    });
  }
})();