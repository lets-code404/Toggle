/**
 * Dark Mode Toggle — script.js
 * ==============================
 * Manages theme switching between light and dark mode using
 * the browser's localStorage API for persistence.
 */

(function () {
  "use strict";

  // ─── Constants ────────────────────────────────────────────
  const STORAGE_KEY = "theme-preference"; // Key used in localStorage
  const DARK = "dark";
  const LIGHT = "light";

  // ─── DOM References ───────────────────────────────────────
  const toggle = document.getElementById("theme-toggle");

  // ─── Helpers ──────────────────────────────────────────────

  /**
   * Reads the saved theme from localStorage.
   *
   * localStorage.getItem(key) returns:
   *   • The stored string value if the key exists.
   *   • null if the key has never been set.
   *
   * We fall back to "light" when there is no saved preference.
   */
  function getSavedTheme() {
    return localStorage.getItem(STORAGE_KEY) || LIGHT;
  }

  /**
   * Persists the given theme string into localStorage.
   *
   * localStorage.setItem(key, value) stores the value as a string
   * under the specified key. It survives page reloads, tab closures,
   * and even browser restarts (unlike sessionStorage).
   */
  function saveTheme(theme) {
    localStorage.setItem(STORAGE_KEY, theme);
  }

  /**
   * Applies the theme to the document by setting the `data-theme`
   * attribute on the <html> element. CSS uses the selector
   * [data-theme="dark"] to override the default (light) variables.
   *
   * Also synchronises the toggle checkbox state so the UI
   * accurately reflects the active theme.
   */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    toggle.checked = theme === DARK;
  }

  // ─── Initialisation ──────────────────────────────────────

  /**
   * On page load we immediately read the saved preference from
   * localStorage and apply it. This means returning visitors will
   * see their previously chosen theme without any flash of the
   * wrong theme.
   */
  const initialTheme = getSavedTheme();
  applyTheme(initialTheme);

  // ─── Event Listener ──────────────────────────────────────

  /**
   * When the user clicks the toggle switch, we:
   *   1. Determine the new theme based on the checkbox state.
   *   2. Apply it visually via the data-theme attribute.
   *   3. Save it to localStorage so it persists across reloads.
   */
  toggle.addEventListener("change", function () {
    const newTheme = this.checked ? DARK : LIGHT;
    applyTheme(newTheme);
    saveTheme(newTheme);
  });
})();
