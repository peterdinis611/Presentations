(function () {
  var btn = document.getElementById("theme-toggle");
  var root = document.documentElement;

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

  apply(root.getAttribute("data-theme") || "light");

  if (btn) {
    btn.addEventListener("click", function () {
      var cur = root.getAttribute("data-theme") || "light";
      apply(cur === "light" ? "dark" : "light");
    });
  }
})();