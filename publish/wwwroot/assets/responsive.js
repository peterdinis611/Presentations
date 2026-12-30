/* Reveal.js: na úzké nebo nízké obrazovce vyplní viewport, na desktopu zůstane 1280×720. */
(function () {
  var DESKTOP = { width: 1280, height: 720, margin: 0.08 };
  var resizeTimer = 0;

  function isCompact() {
    return window.innerWidth < 1100 || window.innerHeight < 620;
  }

  function compactSize() {
    return {
      width: Math.max(240, window.innerWidth),
      height: Math.max(360, window.innerHeight),
      margin: 0,
    };
  }

  function applySize() {
    document.documentElement.classList.toggle('is-compact', isCompact());
    if (typeof Reveal === 'undefined' || !Reveal.isReady || !Reveal.isReady()) return;
    Reveal.configure(isCompact()
      ? Object.assign({ scrollActivationWidth: 0 }, compactSize())
      : Object.assign({ scrollActivationWidth: 0 }, DESKTOP));
    if (window.CourseLab && typeof window.CourseLab.layoutAll === 'function') {
      window.CourseLab.layoutAll();
    }
  }

  function schedule() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(applySize, 80);
  }

  function boot() {
    applySize();
    if (typeof Reveal !== 'undefined' && Reveal.on) {
      Reveal.on('ready', applySize);
    }
  }

  window.addEventListener('resize', schedule);
  window.addEventListener('orientationchange', schedule);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
