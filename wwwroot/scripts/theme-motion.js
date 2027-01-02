(function () {
  var busy = false;
  var clearTimer = 0;
  var GLYPH = '<span class="theme-glyph" aria-hidden="true"><span class="theme-glyph-core"></span></span>';

  function reduceMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function decorate(btn) {
    if (!btn || btn.querySelector(".theme-glyph")) return;
    var text = (btn.textContent || "").replace(/\s+/g, " ").trim();
    if (text === "☀️" || text === "🌙" || text === "☀" || text === "☽") text = "";
    btn.textContent = "";
    btn.insertAdjacentHTML("afterbegin", GLYPH);
    if (text) {
      var label = document.createElement("span");
      label.className = "theme-switch-label";
      label.textContent = text;
      btn.appendChild(label);
    }
  }

  function setLabel(btn, text) {
    if (!btn) return;
    decorate(btn);
    var label = btn.querySelector(".theme-switch-label");
    if (label) label.textContent = text;
    else if (text && (btn.classList.contains("theme-switch") || btn.classList.contains("lab-theme"))) {
      var next = document.createElement("span");
      next.className = "theme-switch-label";
      next.textContent = text;
      btn.appendChild(next);
    }
  }

  function origin(event) {
    var root = document.documentElement;
    var x = window.innerWidth / 2;
    var y = 28;
    var btn = document.getElementById("theme-toggle");
    if (event && typeof event.clientX === "number" && (event.clientX || event.clientY)) {
      x = event.clientX;
      y = event.clientY;
    } else if (btn) {
      var box = btn.getBoundingClientRect();
      x = box.left + box.width / 2;
      y = box.top + box.height / 2;
    }
    var radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    root.style.setProperty("--theme-x", Math.round(x) + "px");
    root.style.setProperty("--theme-y", Math.round(y) + "px");
    root.style.setProperty("--theme-r", Math.ceil(radius) + "px");
  }

  function pulseButton() {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    decorate(btn);
    btn.classList.remove("is-theme-switching");
    void btn.offsetWidth;
    btn.classList.add("is-theme-switching");
  }

  function finish() {
    busy = false;
    document.documentElement.classList.remove("theme-animating");
    document.documentElement.classList.remove("theme-fade");
    var btn = document.getElementById("theme-toggle");
    if (btn) btn.classList.remove("is-theme-switching");
  }

  function run(applyFn, event) {
    if (typeof applyFn !== "function") return;
    if (busy) return;
    busy = true;
    origin(event);
    pulseButton();
    window.clearTimeout(clearTimer);

    var root = document.documentElement;
    root.classList.add("theme-animating");

    if (reduceMotion() || typeof document.startViewTransition !== "function") {
      if (!reduceMotion()) root.classList.add("theme-fade");
      applyFn();
      clearTimer = window.setTimeout(finish, reduceMotion() ? 0 : 520);
      return;
    }

    try {
      var transition = document.startViewTransition(function () {
        applyFn();
      });
      transition.finished.then(finish, finish);
    } catch (error) {
      applyFn();
      finish();
    }
  }

  function decorateAll() {
    decorate(document.getElementById("theme-toggle"));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", decorateAll);
  } else {
    decorateAll();
  }

  window.KurzThemeMotion = {
    decorate: decorate,
    setLabel: setLabel,
    run: run
  };
})();
