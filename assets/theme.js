(function () {
  var STORAGE_KEY = 'dh_catalog_theme';

  function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme, persist) {
    document.documentElement.setAttribute('data-theme', theme);
    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, theme);
      } catch (_err) {
        // Storage may be blocked in strict privacy contexts.
      }
    }
    var btn = document.querySelector('[data-theme-toggle]');
    if (!btn) return;
    var isDark = theme === 'dark';
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('aria-label', isDark ? 'Включить светлую тему' : 'Включить темную тему');
    var label = btn.querySelector('.theme-toggle-label');
    if (label) {
      label.textContent = isDark ? 'Светлая' : 'Темная';
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(getCurrentTheme(), false);
    var btn = document.querySelector('[data-theme-toggle]');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = getCurrentTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  });
})();
