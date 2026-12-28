(function () {
  try {
    var t = localStorage.getItem('presentation-theme');
    if (!t) t = 'light';
    document.documentElement.setAttribute('data-theme', t);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();