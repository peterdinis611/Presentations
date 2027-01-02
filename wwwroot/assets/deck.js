const HLJS_DARK = 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-dark.min.css';
const HLJS_LIGHT = 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-light.min.css';
const REVEAL_DARK = 'https://cdnjs.cloudflare.com/ajax/libs/reveal.js/5.1.0/theme/black.min.css';
const REVEAL_LIGHT = 'https://cdnjs.cloudflare.com/ajax/libs/reveal.js/5.1.0/theme/white.min.css';

function highlightCodeBlocks() {
  if (typeof hljs === 'undefined') return;
  document.querySelectorAll('pre code').forEach((el) => {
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

const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
  themeToggle.addEventListener('click', (event) => {
    const cur = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = cur === 'light' ? 'dark' : 'light';
    if (window.KurzThemeMotion) window.KurzThemeMotion.run(() => applyTheme(next), event);
    else applyTheme(next);
  });
}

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
  if (!navStart) return;
  const i = Reveal.getIndices();
  navStart.classList.toggle('visible', i.h > 0 || i.v > 0);
}
if (navStart) {
  navStart.addEventListener('click', () => Reveal.slide(0));
}
Reveal.on('ready', () => { updateNavStart(); highlightCodeBlocks(); });
Reveal.on('slidechanged', () => { updateNavStart(); highlightCodeBlocks(); });

function quiz(btn, groupId, correct) {
  const group = document.getElementById(groupId);
  if (!group || group.dataset.answered) return;
  group.dataset.answered = '1';
  const fb = document.getElementById(groupId + '-fb');
  Array.from(group.querySelectorAll('.qopt')).forEach((b) => { b.disabled = true; });
  if (correct) {
    btn.classList.add('ok');
    if (fb) fb.innerHTML = '<span style="color:var(--c-green)">✅ Správně! Výborně!</span>';
  } else {
    btn.classList.add('nope');
    if (fb) fb.innerHTML = '<span style="color:var(--c-danger)">❌ Bohužel ne. Správná odpověď je tučně označená výše.</span>';
    Array.from(group.querySelectorAll('.qopt')).forEach((b) => {
      if (b.getAttribute('onclick') && b.getAttribute('onclick').includes('true')) b.classList.add('ok');
    });
  }
}
window.quiz = quiz;
