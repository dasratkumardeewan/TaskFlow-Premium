/**
 * ═══════════════════════════════════════════════════════
 * app.js — TaskFlow v2 Application Bootstrap
 *
 * Entry point. Initializes all modules in order.
 * All heavy lifting is done by individual modules.
 * ═══════════════════════════════════════════════════════
 */
'use strict';

const App = (() => {
  /**
   * Initialize the application
   * Order matters — dependencies must load before dependants
   */
  const init = () => {
    try {
      // 1. Versioning & migration
      Storage.initVersion();

      // 2. Theme (early, prevents flash of wrong theme)
      Theme.init();

      // 3. Load persisted tasks into state
      State.set({ tasks: Storage.loadTasks() });

      // 4. Wire all event listeners
      Events.init();

      // 5. Set min date on due-date input
      Dom.dueDateInput.setAttribute('min', Helpers.todayISO());

      // 6. Initial render
      Renderer.renderAll();

      // 7. Dismiss the loading screen
      _dismissLoader();

      // 8. Log init success
      console.info(
        '%c ✦ TaskFlow v2.0 ready ',
        'background:#f59e0b;color:#0c0c0e;padding:4px 12px;border-radius:6px;font-weight:700;font-family:monospace;'
      );

    } catch (err) {
      console.error('[TaskFlow] Initialization failed:', err);
      _handleInitError(err);
    }
  };

  /** Fade out and remove the loading screen */
  const _dismissLoader = () => {
    const loader = Dom.appLoader;
    if (!loader) return;
    // Small delay for perceived polish
    setTimeout(() => {
      loader.classList.add('fade-out');
      loader.addEventListener('transitionend', () => loader.remove(), { once: true });
    }, 350);
  };

  /** Handle catastrophic init failure gracefully */
  const _handleInitError = (err) => {
    const loader = Dom.appLoader;
    if (loader) {
      loader.innerHTML = `
        <div style="text-align:center;padding:2rem;color:#f87171;font-family:sans-serif;">
          <p style="font-size:1.5rem;margin-bottom:0.5rem;">⚠ TaskFlow failed to start</p>
          <p style="font-size:0.85rem;opacity:0.7;">${err.message}</p>
          <button onclick="location.reload()" style="margin-top:1rem;padding:0.5rem 1.5rem;background:#f59e0b;color:#0c0c0e;border:none;border-radius:8px;cursor:pointer;font-weight:600;">
            Reload
          </button>
        </div>
      `;
    }
  };

  return Object.freeze({ init });
})();

// Bootstrap on DOM ready
document.addEventListener('DOMContentLoaded', () => App.init());
