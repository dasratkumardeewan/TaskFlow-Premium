/**
 * ═══════════════════════════════════════
 * modules/state.js — Centralized App State
 * Single source of truth. No direct mutation
 * outside of this module's methods.
 * ═══════════════════════════════════════
 */
'use strict';

const State = (() => {
  /** @type {object} Internal state */
  let _state = {
    tasks:          [],       // Task[]
    filter:         'all',    // 'all' | 'active' | 'completed'
    sort:           'default',// 'default'|'priority'|'date'|'alpha'|'created'
    search:         '',       // string
    activeCategory: 'all',    // category key or 'all'
    theme:          'dark',   // 'dark' | 'light'
    draggingId:     null,     // string | null
    subtaskOpenId:  null,     // string | null — task id whose subtask modal is open
    undoStack:      [],       // Array<{ tasks: Task[], label: string }>
    isLoading:      false,    // app-level loading flag
  };

  const MAX_UNDO = 10;

  /**
   * Get a shallow copy of state (prevents external mutation)
   * @returns {object}
   */
  const get = () => ({ ..._state, tasks: [..._state.tasks] });

  /**
   * Partial state update — merges provided keys
   * @param {Partial<typeof _state>} patch
   */
  const set = (patch) => {
    _state = { ..._state, ...patch };
  };

  /**
   * Push current tasks onto undo stack before a destructive change
   * @param {string} label - description of what's being undone
   */
  const pushUndo = (label = 'action') => {
    _state.undoStack = [
      { tasks: Helpers.deepClone(_state.tasks), label },
      ..._state.undoStack,
    ].slice(0, MAX_UNDO);
  };

  /**
   * Pop the last undo state and restore it
   * @returns {{ restored: boolean, label: string }}
   */
  const popUndo = () => {
    if (_state.undoStack.length === 0) return { restored: false, label: '' };
    const [head, ...rest] = _state.undoStack;
    _state.tasks     = head.tasks;
    _state.undoStack = rest;
    return { restored: true, label: head.label };
  };

  /** Check if there's anything to undo */
  const canUndo = () => _state.undoStack.length > 0;

  return Object.freeze({ get, set, pushUndo, popUndo, canUndo });
})();
