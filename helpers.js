/**
 * ═══════════════════════════════════════
 * utils/helpers.js — Pure Utility Functions
 * No side effects, no DOM, no state
 * ═══════════════════════════════════════
 */
'use strict';

const Helpers = (() => {
  /**
   * Generate a unique ID string
   * @param {string} [prefix='id']
   * @returns {string}
   */
  const uid = (prefix = 'id') =>
    `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  /**
   * Escape HTML to prevent XSS
   * @param {string} str
   * @returns {string}
   */
  const escHtml = (str) => {
    const map = { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' };
    return String(str).replace(/[&<>"']/g, (c) => map[c]);
  };

  /**
   * Debounce a function call
   * @param {Function} fn
   * @param {number} delay - ms
   * @returns {Function}
   */
  const debounce = (fn, delay = 300) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  };

  /**
   * Format a date string (YYYY-MM-DD) for display
   * Returns relative labels like "Today", "Overdue", or formatted date
   * @param {string} dateStr
   * @returns {{ label: string, status: 'overdue'|'today'|'soon'|'future'|null }}
   */
  const formatDueDate = (dateStr) => {
    if (!dateStr) return null;
    try {
      const due = new Date(`${dateStr}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const diff = Math.round((due - today) / 86_400_000);
      const label = due.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

      if (diff < 0)   return { label: `${label} · overdue`,   status: 'overdue' };
      if (diff === 0) return { label: 'Due today',             status: 'today' };
      if (diff === 1) return { label: 'Due tomorrow',          status: 'soon' };
      if (diff <= 3)  return { label: `Due in ${diff} days`,   status: 'soon' };
      return { label, status: 'future' };
    } catch {
      return null;
    }
  };

  /**
   * Clamp a number between min and max
   * @param {number} n
   * @param {number} min
   * @param {number} max
   * @returns {number}
   */
  const clamp = (n, min, max) => Math.min(Math.max(n, min), max);

  /**
   * Deep clone a plain object (JSON safe)
   * @param {*} obj
   * @returns {*}
   */
  const deepClone = (obj) => JSON.parse(JSON.stringify(obj));

  /**
   * Get today's date in YYYY-MM-DD format
   * @returns {string}
   */
  const todayISO = () => new Date().toISOString().split('T')[0];

  return Object.freeze({ uid, escHtml, debounce, formatDueDate, clamp, deepClone, todayISO });
})();
