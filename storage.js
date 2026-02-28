/**
 * ═══════════════════════════════════════
 * modules/storage.js — LocalStorage Layer
 * Versioned, validated, with fallback on corruption
 * ═══════════════════════════════════════
 */
'use strict';

const Storage = (() => {
  const TASKS_KEY   = 'taskflow_tasks';
  const THEME_KEY   = 'taskflow_theme';
  const VERSION_KEY = 'taskflow_version';
  const CURRENT_VERSION = '2.0';

  /**
   * Check if localStorage is available
   * @returns {boolean}
   */
  const isAvailable = () => {
    try {
      const k = '__tf_test__';
      localStorage.setItem(k, '1');
      localStorage.removeItem(k);
      return true;
    } catch {
      return false;
    }
  };

  /**
   * Safely get a value from localStorage
   * @param {string} key
   * @returns {string|null}
   */
  const get = (key) => {
    if (!isAvailable()) return null;
    try { return localStorage.getItem(key); } catch { return null; }
  };

  /**
   * Safely set a value in localStorage
   * @param {string} key
   * @param {string} value
   */
  const set = (key, value) => {
    if (!isAvailable()) return;
    try { localStorage.setItem(key, value); } catch (e) {
      console.warn('[TaskFlow Storage] Write failed:', e.message);
    }
  };

  /**
   * Load and validate tasks from localStorage
   * Returns empty array if data is missing or corrupt
   * @returns {object[]}
   */
  const loadTasks = () => {
    const raw = get(TASKS_KEY);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Validator.sanitizeTaskList(parsed);
    } catch (e) {
      console.warn('[TaskFlow Storage] Corrupt task data, resetting.', e.message);
      // Backup corrupt data before clearing
      set(`${TASKS_KEY}_corrupt_backup`, get(TASKS_KEY) || '');
      set(TASKS_KEY, '[]');
      return [];
    }
  };

  /**
   * Persist tasks to localStorage
   * @param {object[]} tasks
   */
  const saveTasks = (tasks) => {
    set(TASKS_KEY, JSON.stringify(tasks));
  };

  /**
   * Load user's theme preference
   * @returns {'dark'|'light'}
   */
  const loadTheme = () => {
    const saved = get(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    // Respect system preference if no saved preference
    if (window.matchMedia?.('(prefers-color-scheme: light)').matches) return 'light';
    return 'dark';
  };

  /**
   * Save theme preference
   * @param {'dark'|'light'} theme
   */
  const saveTheme = (theme) => {
    set(THEME_KEY, theme);
  };

  /**
   * Handle storage version migration
   * Called once on app init
   */
  const initVersion = () => {
    const storedVersion = get(VERSION_KEY);
    if (storedVersion !== CURRENT_VERSION) {
      // Future: run migration logic here per version
      set(VERSION_KEY, CURRENT_VERSION);
    }
  };

  /**
   * Export all tasks as a downloadable JSON file
   * @param {object[]} tasks
   */
  const exportJSON = (tasks) => {
    const payload = JSON.stringify(tasks, null, 2);
    const blob    = new Blob([payload], { type: 'application/json' });
    const url     = URL.createObjectURL(blob);
    const a       = document.createElement('a');
    a.href        = url;
    a.download    = `taskflow-export-${Helpers.todayISO()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  /**
   * Parse and validate imported JSON string
   * @param {string} jsonStr
   * @returns {{ tasks: object[], error: string|null }}
   */
  const parseImport = (jsonStr) => {
    try {
      const raw = JSON.parse(jsonStr);
      const tasks = Validator.sanitizeTaskList(Array.isArray(raw) ? raw : [raw]);
      if (tasks.length === 0) return { tasks: [], error: 'No valid tasks found in the imported data.' };
      return { tasks, error: null };
    } catch {
      return { tasks: [], error: 'Invalid JSON. Please check your file and try again.' };
    }
  };

  return Object.freeze({ loadTasks, saveTasks, loadTheme, saveTheme, initVersion, exportJSON, parseImport, isAvailable });
})();
