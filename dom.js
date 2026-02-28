/**
 * ═══════════════════════════════════════
 * modules/dom.js — Cached DOM References
 * All querySelector calls in one place
 * ═══════════════════════════════════════
 */
'use strict';

const Dom = (() => {
  /** @param {string} id @returns {HTMLElement} */
  const id  = (selector) => document.getElementById(selector);
  /** @param {string} sel @returns {HTMLElement} */
  const qs  = (sel)      => document.querySelector(sel);
  /** @param {string} sel @returns {NodeList} */
  const qsa = (sel)      => document.querySelectorAll(sel);

  return Object.freeze({
    // App shell
    appLoader:        id('app-loader'),
    body:             document.body,

    // Input
    taskInput:        id('task-input'),
    addBtn:           id('add-btn'),
    prioritySelect:   id('priority-select'),
    categorySelect:   id('category-select'),
    dueDateInput:     id('due-date'),
    tagsInput:        id('tags-input'),
    inputCard:        id('input-card'),

    // Controls
    searchInput:      id('search-input'),
    searchClear:      id('search-clear'),
    sortSelect:       id('sort-select'),
    filterTabs:       qsa('.filter-tab'),
    bulkClearDone:    id('bulk-clear-done'),
    bulkDeleteSel:    id('bulk-delete-selected'),
    selectAllBtn:     id('select-all-btn'),

    // Task list
    taskList:         id('task-list'),
    emptyState:       id('empty-state'),
    emptyTitle:       id('empty-title'),
    emptySubtitle:    id('empty-subtitle'),

    // Stats
    statTotal:        id('stat-total'),
    statPending:      id('stat-pending'),
    statDone:         id('stat-done'),
    progressBar:      id('progress-bar'),
    progressTrack:    id('progress-track'),
    progressPct:      id('progress-pct'),
    pageSubtitle:     id('page-subtitle'),

    // Theme
    themeToggle:      id('theme-toggle'),
    themeToggleMob:   id('theme-toggle-mobile'),
    themeIconSun:     id('theme-icon-sun'),
    themeIconMoon:    id('theme-icon-moon'),

    // Sidebar / mobile
    sidebar:          id('sidebar'),
    hamburger:        id('hamburger'),
    sidebarOverlay:   id('sidebar-overlay'),
    catItems:         qsa('.cat-item'),

    // Confirmation modal
    modalOverlay:     id('modal-overlay'),
    modalTitle:       id('modal-title'),
    modalMessage:     id('modal-message'),
    modalConfirm:     id('modal-confirm'),
    modalCancel:      id('modal-cancel'),

    // Subtask modal
    subtaskModal:     id('subtask-modal'),
    subtaskInput:     id('subtask-input'),
    subtaskAddBtn:    id('subtask-add-btn'),
    subtaskList:      id('subtask-list'),
    subtaskTaskTitle: id('subtask-task-title'),
    subtaskClose:     id('subtask-modal-close'),
    subtaskModalBar:  id('subtask-modal-bar'),
    subtaskModalPct:  id('subtask-modal-pct'),

    // Import modal
    importModal:      id('import-modal'),
    importTextarea:   id('import-textarea'),
    importConfirm:    id('import-confirm'),
    importCancel:     id('import-cancel'),
    importFileInput:  id('import-file-input'),

    // Data tools
    exportBtn:        id('export-btn'),
    importBtn:        id('import-btn'),

    // Toast container
    toastContainer:   id('toast-container'),
  });
})();
