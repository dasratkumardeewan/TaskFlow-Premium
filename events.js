/**
 * ═══════════════════════════════════════
 * modules/events.js — Event Bus
 * All event listeners bound once via delegation
 * ═══════════════════════════════════════
 */
'use strict';

const Events = (() => {

  /** Initialize all event listeners */
  const init = () => {
    _bindInput();
    _bindTaskList();
    _bindControls();
    _bindSidebar();
    _bindModals();
    _bindKeyboard();
    _bindDataTools();
  };

  /* ────────────────────────────────
     INPUT SECTION
  ──────────────────────────────── */
  const _bindInput = () => {
    Dom.addBtn.addEventListener('click', () => Actions.addTask());

    Dom.taskInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') Actions.addTask();
    });

    // Expand meta row when input is focused
    Dom.taskInput.addEventListener('focus', () => {
      Dom.inputCard.classList.add('is-expanded');
    });
  };

  /* ────────────────────────────────
     TASK LIST (event delegation)
  ──────────────────────────────── */
  const _bindTaskList = () => {
    Dom.taskList.addEventListener('click', (e) => {
      const card   = e.target.closest('.task-card');
      if (!card) return;
      const id     = card.getAttribute('data-id');
      const action = e.target.closest('[data-action]')?.getAttribute('data-action');
      const { tasks } = State.get();
      const task   = tasks.find(t => t.id === id);
      if (!task) return;

      switch (action) {
        case 'toggle':   Actions.toggleTask(id); break;
        case 'delete':   Actions.deleteTask(id); break;
        case 'edit':     Actions.startInlineEdit(card, task); break;
        case 'subtasks': Actions.openSubtasks(id); break;
      }
    });
  };

  /* ────────────────────────────────
     CONTROLS: search, filter, sort, bulk
  ──────────────────────────────── */
  const _bindControls = () => {
    // Debounced search
    const debouncedSearch = Helpers.debounce((val) => {
      State.set({ search: val });
      Renderer.renderAll();
      // Show/hide clear button
      Dom.searchClear.classList.toggle('hidden', !val);
    }, 250);

    Dom.searchInput.addEventListener('input', (e) => debouncedSearch(e.target.value.trim()));

    Dom.searchClear?.addEventListener('click', () => {
      Dom.searchInput.value = '';
      State.set({ search: '' });
      Dom.searchClear.classList.add('hidden');
      Renderer.renderAll();
      Dom.searchInput.focus();
    });

    // Filter tabs
    Dom.filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        Dom.filterTabs.forEach(t => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        State.set({ filter: tab.getAttribute('data-filter') });
        Renderer.renderAll();
      });
    });

    // Sort
    Dom.sortSelect.addEventListener('change', (e) => {
      State.set({ sort: e.target.value });
      Renderer.renderList();
    });

    // Bulk actions
    Dom.bulkClearDone.addEventListener('click', () => Actions.clearCompleted());
    Dom.bulkDeleteSel.addEventListener('click', () => Actions.deleteSelected());
    Dom.selectAllBtn?.addEventListener('click', () => Actions.toggleSelectAll());
  };

  /* ────────────────────────────────
     SIDEBAR
  ──────────────────────────────── */
  const _bindSidebar = () => {
    // Theme toggles (desktop + mobile)
    Dom.themeToggle?.addEventListener('click', () => Theme.toggle());
    Dom.themeToggleMob?.addEventListener('click', () => Theme.toggle());

    // Mobile hamburger
    Dom.hamburger?.addEventListener('click', () => {
      const isOpen = Dom.sidebar.classList.toggle('is-open');
      Dom.sidebarOverlay.classList.toggle('hidden', !isOpen);
      Dom.hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    Dom.sidebarOverlay?.addEventListener('click', _closeSidebar);

    // Category items — keyboard + click
    Dom.catItems.forEach(item => {
      const selectCat = () => {
        Dom.catItems.forEach(i => {
          i.classList.remove('active');
          i.setAttribute('aria-pressed', 'false');
        });
        item.classList.add('active');
        item.setAttribute('aria-pressed', 'true');
        State.set({ activeCategory: item.getAttribute('data-cat') });
        Renderer.renderAll();
        _closeSidebar();
      };
      item.addEventListener('click',   selectCat);
      item.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectCat(); } });
    });
  };

  const _closeSidebar = () => {
    Dom.sidebar.classList.remove('is-open');
    Dom.sidebarOverlay.classList.add('hidden');
    Dom.hamburger?.setAttribute('aria-expanded', 'false');
  };

  /* ────────────────────────────────
     MODALS
  ──────────────────────────────── */
  const _bindModals = () => {
    // Confirmation modal
    Dom.modalConfirm.addEventListener('click', () => Modal.resolve(true));
    Dom.modalCancel.addEventListener('click',  () => Modal.resolve(false));
    Dom.modalOverlay.addEventListener('click', (e) => { if (e.target === Dom.modalOverlay) Modal.resolve(false); });

    // Subtask modal
    Dom.subtaskAddBtn.addEventListener('click', () => Actions.addSubtask());
    Dom.subtaskInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') Actions.addSubtask(); });
    Dom.subtaskClose.addEventListener('click', () => Actions.closeSubtasks());
    Dom.subtaskModal.addEventListener('click', (e) => { if (e.target === Dom.subtaskModal) Actions.closeSubtasks(); });

    // Subtask list delegation
    Dom.subtaskList.addEventListener('click', (e) => {
      const li  = e.target.closest('.subtask-item');
      if (!li) return;
      const subId    = li.getAttribute('data-sub-id');
      const subAction = e.target.closest('[data-sub-action]')?.getAttribute('data-sub-action');
      const { subtaskOpenId } = State.get();
      if (subAction === 'toggle') Actions.toggleSubtask(subtaskOpenId, subId);
      if (subAction === 'delete') Actions.deleteSubtask(subtaskOpenId, subId);
    });

    // Import modal
    Dom.importConfirm?.addEventListener('click', () => Actions.confirmImport());
    Dom.importCancel?.addEventListener('click',  () => Actions.closeImport());
    Dom.importModal?.addEventListener('click', (e) => { if (e.target === Dom.importModal) Actions.closeImport(); });

    // File upload for import
    Dom.importFileInput?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => { Dom.importTextarea.value = ev.target.result; };
      reader.readAsText(file);
    });
  };

  /* ────────────────────────────────
     KEYBOARD SHORTCUTS
  ──────────────────────────────── */
  const _bindKeyboard = () => {
    document.addEventListener('keydown', (e) => {
      const inInput = ['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName);

      // Esc → close any open modal
      if (e.key === 'Escape') {
        Modal.resolve(false);
        Actions.closeSubtasks();
        Actions.closeImport();
        return;
      }

      // Skip shortcuts when typing
      if (inInput) return;

      // Ctrl+F → search focus
      if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        Dom.searchInput.focus();
      }

      // Ctrl+Z → undo
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key === 'z') {
        e.preventDefault();
        Actions.undo();
      }

      // Ctrl+Shift+T → theme toggle
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'T') {
        e.preventDefault();
        Theme.toggle();
      }
    });
  };

  /* ────────────────────────────────
     DATA TOOLS
  ──────────────────────────────── */
  const _bindDataTools = () => {
    Dom.exportBtn?.addEventListener('click', () => Actions.exportTasks());
    Dom.importBtn?.addEventListener('click', () => Actions.openImport());
  };

  return Object.freeze({ init });
})();
