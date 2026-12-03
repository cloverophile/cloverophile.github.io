/* theme.js — light / dark theme.
   Loaded in <head> (not deferred) so the right theme is applied before the
   page paints, which avoids a white flash in dark mode. */
(function () {
  var KEY = "cloverlog-theme";
  var root = document.documentElement;

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  // 1. Pick the theme: saved choice first, then the operating-system setting.
  var theme = saved() || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  root.setAttribute("data-theme", theme);

  // 2. Wire up every button with [data-theme-toggle] once the page is ready.
  document.addEventListener("DOMContentLoaded", function () {
    var buttons = document.querySelectorAll("[data-theme-toggle]");
    buttons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(root.getAttribute("data-theme") === "dark"));
      btn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try { localStorage.setItem(KEY, next); } catch (e) { /* private mode: ignore */ }
        buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(next === "dark")); });
      });
    });
  });
})();
