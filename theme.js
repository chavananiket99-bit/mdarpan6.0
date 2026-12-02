// Port of src/app/context/ThemeContext.tsx
(function () {
  const KEY = 'mdarpan-theme';

  function getInitialTheme() {
    const stored = window.MDarpanStorage.get(KEY);
    if (stored === 'light' || stored === 'dark') return stored;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  function applyTheme(theme) {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
    window.MDarpanStorage.set(KEY, theme);
  }

  function getTheme() {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }

  function toggleTheme() {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    document.dispatchEvent(new CustomEvent('mdarpan:theme-changed', { detail: { theme: next } }));
    return next;
  }

  // Applied as early as possible (called inline in <head> too, this is the idempotent re-apply)
  applyTheme(getInitialTheme());

  window.MDarpanTheme = { getTheme, toggleTheme, applyTheme };
})();
