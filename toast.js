/**
 * ═══════════════════════════════════════
 * modules/toast.js — Toast Notification System
 * Supports message types, undo actions, auto-dismiss
 * ═══════════════════════════════════════
 */
'use strict';

const Toast = (() => {
  const ICONS = {
    success: '✓',
    error:   '⚠',
    info:    '✦',
    warning: '!',
  };

  /**
   * Show a toast notification
   * @param {string} message
   * @param {object} [options]
   * @param {'success'|'error'|'info'|'warning'} [options.type='info']
   * @param {number} [options.duration=2800] - ms before auto-dismiss
   * @param {string} [options.undoLabel] - if provided, shows an undo button
   * @param {Function} [options.onUndo] - callback when undo is clicked
   */
  const show = (message, { type = 'info', duration = 2800, undoLabel, onUndo } = {}) => {
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.setAttribute('role', 'status');

    toast.innerHTML = `
      <span class="toast-icon" aria-hidden="true">${ICONS[type] || ICONS.info}</span>
      <span class="toast-msg">${Helpers.escHtml(message)}</span>
      ${undoLabel && onUndo ? `<button class="toast-undo" type="button">${Helpers.escHtml(undoLabel)}</button>` : ''}
    `;

    // Undo button handler
    if (undoLabel && onUndo) {
      const undoBtn = toast.querySelector('.toast-undo');
      undoBtn.addEventListener('click', () => {
        onUndo();
        dismiss(toast);
      });
    }

    Dom.toastContainer.prepend(toast);

    // Trigger enter animation on next frame
    requestAnimationFrame(() => {
      requestAnimationFrame(() => toast.classList.add('toast--show'));
    });

    // Auto-dismiss
    const timer = setTimeout(() => dismiss(toast), duration);

    // Manual dismiss on click
    toast.addEventListener('click', (e) => {
      if (!e.target.classList.contains('toast-undo')) {
        clearTimeout(timer);
        dismiss(toast);
      }
    });
  };

  /**
   * Dismiss a specific toast element
   * @param {HTMLElement} toast
   */
  const dismiss = (toast) => {
    if (!toast.isConnected) return;
    toast.classList.remove('toast--show');
    toast.classList.add('toast--hiding');
    setTimeout(() => toast.remove(), 300);
  };

  return Object.freeze({ show });
})();
