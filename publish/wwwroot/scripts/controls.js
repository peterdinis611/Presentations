(function () {
  var selector = "button, input, textarea, select, summary, [role='button']";

  function controlFrom(node) {
    if (!node || !node.closest) return null;
    var el = node.closest(selector);
    if (!el || el.disabled || el.getAttribute("aria-disabled") === "true") return null;
    if (el.closest(".monaco-editor")) return null;
    return el;
  }

  function clearClicked() {
    document.querySelectorAll(".is-clicked").forEach(function (el) {
      el.classList.remove("is-clicked");
    });
  }

  document.addEventListener("pointerdown", function (event) {
    var el = controlFrom(event.target);
    if (!el) return;
    clearClicked();
    el.classList.add("is-clicked");
  }, true);

  document.addEventListener("pointerup", clearClicked, true);
  document.addEventListener("pointercancel", clearClicked, true);

  document.addEventListener("keydown", function (event) {
    if (event.key !== " " && event.key !== "Enter") return;
    var el = controlFrom(document.activeElement);
    if (!el) return;
    el.classList.add("is-clicked");
  });

  document.addEventListener("keyup", function (event) {
    if (event.key !== " " && event.key !== "Enter") return;
    clearClicked();
  });
})();
