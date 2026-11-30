(() => {
  "use strict";

  const root = document.documentElement;
  // Start with the light default when upgrading from earlier theme preferences.
  const storageKey = "native-cube-theme-v2";
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const lightColor = themeColor?.content;
  let button;

  function readTheme() {
    try {
      return localStorage.getItem(storageKey) === "dark" ? "dark" : "light";
    } catch {
      return root.dataset.theme || "light";
    }
  }

  function applyTheme(theme) {
    const dark = theme === "dark";
    root.dataset.theme = theme;
    if (themeColor) themeColor.content = dark ? "#131521" : lightColor;
    if (button) {
      button.setAttribute("aria-pressed", String(dark));
      button.title = dark ? "Switch to light mode" : "Switch to dark mode";
    }
  }

  applyTheme(readTheme());

  window.addEventListener("storage", (event) => {
    if (event.key === storageKey || event.key === null) {
      applyTheme(readTheme());
    }
  });

  window.addEventListener("pageshow", (event) => {
    if (event.persisted) applyTheme(readTheme());
  });

  document.addEventListener("DOMContentLoaded", () => {
    button = document.querySelector("[data-theme-toggle]");
    if (!button) return;

    button.addEventListener("click", () => {
      const theme = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(theme);
      try {
        localStorage.setItem(storageKey, theme);
      } catch {
        // Apply the choice for this page when storage is unavailable.
      }
    });
    applyTheme(root.dataset.theme);
    button.hidden = false;
  }, { once: true });
})();
