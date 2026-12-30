(function () {
  var btn = document.getElementById("theme-toggle");
  var root = document.documentElement;
  var revealTimer = 0;

  function apply(theme) {
    var next = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("presentation-theme", next);
    if (btn) {
      var isLight = next === "light";
      btn.textContent = isLight ? "Tmavý režim" : "Světlý režim";
      btn.setAttribute("aria-label", btn.textContent);
      btn.setAttribute("aria-pressed", isLight ? "false" : "true");
    }
  }

  apply(root.getAttribute("data-theme") || "dark");

  if (btn) {
    btn.addEventListener("click", function () {
      var cur = root.getAttribute("data-theme") || "light";
      apply(cur === "light" ? "dark" : "light");
    });
  }

  function reduceMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function targetFromHref(href) {
    if (!href || href.charAt(0) !== "#" || href.length < 2) return null;
    var id = href.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch (error) {
      return null;
    }
    return id ? document.getElementById(id) : null;
  }

  function markNav(id) {
    document.querySelectorAll(".kurz-side-nav a").forEach(function (link) {
      if (link.getAttribute("href") === "#" + id) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function reveal(target) {
    if (!target) return;

    var notes = document.getElementById("technika");
    if (notes && (target === notes || notes.contains(target))) {
      notes.scrollTop = 0;
    }

    var heading = target.querySelector("h2") || target;
    heading.classList.remove("is-revealed");
    void heading.offsetWidth;
    heading.classList.add("is-revealed");
    window.clearTimeout(revealTimer);
    revealTimer = window.setTimeout(function () {
      heading.classList.remove("is-revealed");
    }, 1400);

    target.scrollIntoView({
      behavior: reduceMotion() ? "auto" : "smooth",
      block: "start"
    });

    if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
    markNav(target.id);
  }

  function go(href, updateHistory) {
    var target = targetFromHref(href);
    if (!target) return false;
    if (updateHistory) {
      var next = location.pathname + location.search + "#" + target.id;
      if (location.hash !== "#" + target.id) history.pushState(null, "", next);
    }
    reveal(target);
    return true;
  }

  document.addEventListener("click", function (event) {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    var node = event.target;
    if (node && node.nodeType === 3) node = node.parentElement;
    var link = node && node.closest ? node.closest('a[href^="#"]') : null;
    if (!link || (link.target && link.target !== "_self")) return;
    if (!go(link.getAttribute("href"), true)) return;
    event.preventDefault();
  });

  window.addEventListener("popstate", function () {
    var target = targetFromHref(location.hash);
    if (target) reveal(target);
    else markNav("");
  });

  if (location.hash) {
    window.requestAnimationFrame(function () {
      go(location.hash, false);
    });
  }
})();
