(function () {
  var toggle = document.getElementById("theme-toggle");
  if (!toggle) return;
  var icon = document.getElementById("theme-toggle-icon");
  var darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function effectiveTheme() {
    var saved = document.documentElement.dataset.theme;
    if (saved === "dark" || saved === "light") return saved;
    return darkQuery.matches ? "dark" : "light";
  }

  function render() {
    var isDark = effectiveTheme() === "dark";
    if (icon) icon.textContent = isDark ? "☀" : "☾";
    toggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme"
    );
  }

  toggle.addEventListener("click", function () {
    var next = effectiveTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("battlepup-theme", next);
    } catch (e) { /* choice still applies for this visit */ }
    render();
  });

  // Keep the icon honest while the user is following the OS setting.
  if (typeof darkQuery.addEventListener === "function") {
    darkQuery.addEventListener("change", render);
  }

  render();
})();
