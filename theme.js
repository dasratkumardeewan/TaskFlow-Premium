/**
 * ═══════════════════════════════════════
 * modules/theme.js — Theme Management
 * Dark / light mode with system preference detection
 * ═══════════════════════════════════════
 */
'use strict';

const Theme = (() => {
  /** Initialize theme from storage or system preference */
  const init = () => {
    State.set({ theme: Storage.loadTheme() });
    _apply();

    // Listen for OS-level theme changes
    window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      // Only auto-switch if user hasn't set an explicit preference
      if (!Storage.loadTheme()) {
        State.set({ theme: e.matches ? 'dark' : 'light' });
        _apply();
      }
    });
  };

  /** Toggle between dark and light */
  const toggle = () => {
    const { theme } = State.get();
    State.set({ theme: theme === 'dark' ? 'light' : 'dark' });
    Storage.saveTheme(State.get().theme);
    _apply();
  };

  /** Apply current theme to DOM */
  const _apply = () => {
    const { theme } = State.get();
    document.documentElement.setAttribute('data-theme', theme);

    // Swap SVG icons
    if (Dom.themeIconSun && Dom.themeIconMoon) {
      Dom.themeIconSun.classList.toggle('hidden',  theme === 'light');
      Dom.themeIconMoon.classList.toggle('hidden', theme === 'dark');
    }

    // Update aria-label on toggles
    const label = `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`;
    Dom.themeToggle?.setAttribute('aria-label', label);
    Dom.themeToggleMob?.setAttribute('aria-label', label);
  };

  return Object.freeze({ init, toggle });
})();
