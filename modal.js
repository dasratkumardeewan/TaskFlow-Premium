/**
 * ═══════════════════════════════════════
 * modules/modal.js — Promise-Based Modal
 * Returns a Promise<boolean> for confirm/cancel
 * ═══════════════════════════════════════
 */
'use strict';

const Modal = (() => {
  let _resolve = null;
  let _previousFocus = null;

  /**
   * Show the confirmation modal
   * @param {string} title
   * @param {string} message
   * @param {string} [confirmLabel='Delete']
   * @returns {Promise<boolean>}
   */
  const confirm = (title = 'Are you sure?', message = 'This cannot be undone.', confirmLabel = 'Delete') => {
    Dom.modalTitle.textContent    = title;
    Dom.modalMessage.textContent  = message;
    Dom.modalConfirm.textContent  = confirmLabel;

    // Save current focus to restore on close
    _previousFocus = document.activeElement;

    Dom.modalOverlay.classList.remove('hidden');
    Dom.modalOverlay.removeAttribute('aria-hidden');
    Dom.modalConfirm.focus();

    // Trap focus inside modal
    Dom.modalOverlay.addEventListener('keydown', _trapFocus);

    return new Promise((resolve) => { _resolve = resolve; });
  };

  /**
   * Resolve the modal promise and close it
   * @param {boolean} value
   */
  const resolve = (value) => {
    if (!_resolve) return;
    _resolve(value);
    _resolve = null;
    Dom.modalOverlay.classList.add('hidden');
    Dom.modalOverlay.setAttribute('aria-hidden', 'true');
    Dom.modalOverlay.removeEventListener('keydown', _trapFocus);
    // Restore focus
    if (_previousFocus?.focus) _previousFocus.focus();
  };

  /**
   * Focus trap handler — keeps keyboard navigation inside modal
   * @param {KeyboardEvent} e
   */
  const _trapFocus = (e) => {
    if (e.key === 'Tab') {
      const focusable = [...Dom.modalOverlay.querySelectorAll('button, [href], input, [tabindex]:not([tabindex="-1"])')];
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last  = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  return Object.freeze({ confirm, resolve });
})();
