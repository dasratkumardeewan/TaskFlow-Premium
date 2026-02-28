/**
 * ═══════════════════════════════════════
 * modules/actions.js — Task CRUD & Business Logic
 * All mutations to state go through here
 * ═══════════════════════════════════════
 */
'use strict';

const Actions = (() => {

  /* ──────────────────────────────────
     TASK CREATION
  ────────────────────────────────── */

  /**
   * Add a new task from the input form
   * Validates, creates, saves, and renders
   */
  const addTask = () => {
    const title    = Dom.taskInput.value.trim();
    const validation = Validator.validateTitle(title);

    if (!validation.valid) {
      Dom.taskInput.classList.remove('shake');
      void Dom.taskInput.offsetWidth;
      Dom.taskInput.classList.add('shake');
      Dom.taskInput.addEventListener('animationend', () => Dom.taskInput.classList.remove('shake'), { once: true });
      Toast.show(validation.error, { type: 'error', duration: 3000 });
      Dom.taskInput.focus();
      return;
    }

    const tags = Validator.parseTags(Dom.tagsInput.value);

    const task = {
      id:        Helpers.uid('task'),
      title:     title,
      completed: false,
      priority:  Dom.prioritySelect.value  || 'medium',
      category:  Dom.categorySelect.value  || 'work',
      dueDate:   Dom.dueDateInput.value    || '',
      tags,
      subtasks:  [],
      createdAt: Date.now(),
    };

    const { tasks } = State.get();
    State.set({ tasks: [task, ...tasks] });
    Storage.saveTasks(State.get().tasks);
    Renderer.renderAll();
    Toast.show('Task added', { type: 'success' });

    // Reset form
    Dom.taskInput.value    = '';
    Dom.tagsInput.value    = '';
    Dom.dueDateInput.value = '';
    Dom.taskInput.focus();
  };

  /* ──────────────────────────────────
     TASK TOGGLE
  ────────────────────────────────── */

  /**
   * Toggle completion state of a task
   * @param {string} id
   */
  const toggleTask = (id) => {
    const { tasks } = State.get();
    State.set({
      tasks: tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    });
    Storage.saveTasks(State.get().tasks);
    Renderer.renderAll();
    const task = State.get().tasks.find(t => t.id === id);
    Toast.show(task?.completed ? 'Task completed! 🎉' : 'Task marked active', { type: 'info' });
  };

  /* ──────────────────────────────────
     TASK EDIT (inline)
  ────────────────────────────────── */

  /**
   * Begin inline editing of a task title
   * @param {HTMLElement} li - the task card element
   * @param {object} task
   */
  const startInlineEdit = (li, task) => {
    const titleEl = li.querySelector('.task-title');
    if (!titleEl) return;

    const input = document.createElement('input');
    input.type      = 'text';
    input.className = 'task-edit-input';
    input.value     = task.title;
    input.setAttribute('aria-label', 'Edit task title');
    input.maxLength = 200;
    titleEl.replaceWith(input);
    input.focus();
    input.select();

    const finish = () => {
      const newTitle = input.value.trim();
      const check    = Validator.validateTitle(newTitle);
      if (check.valid && newTitle !== task.title) {
        const { tasks } = State.get();
        State.set({ tasks: tasks.map(t => t.id === task.id ? { ...t, title: newTitle } : t) });
        Storage.saveTasks(State.get().tasks);
        Toast.show('Task updated', { type: 'success' });
      }
      Renderer.renderAll();
    };

    const cancel = () => Renderer.renderAll();

    input.addEventListener('blur', finish);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter')  { e.preventDefault(); input.removeEventListener('blur', finish); finish(); }
      if (e.key === 'Escape') { e.preventDefault(); input.removeEventListener('blur', finish); cancel(); }
    });
  };

  /* ──────────────────────────────────
     TASK DELETION
  ────────────────────────────────── */

  /**
   * Delete a task with confirmation modal + undo
   * @param {string} id
   */
  const deleteTask = async (id) => {
    const { tasks } = State.get();
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    const confirmed = await Modal.confirm(
      'Delete Task?',
      `"${task.title.slice(0, 60)}${task.title.length > 60 ? '…' : ''}" will be permanently deleted.`,
      'Delete'
    );
    if (!confirmed) return;

    // Animate card out
    const card = Dom.taskList.querySelector(`[data-id="${id}"]`);
    if (card) {
      State.pushUndo('task deletion');
      card.classList.add('is-removing');
      await new Promise(r => setTimeout(r, 280));
    } else {
      State.pushUndo('task deletion');
    }

    State.set({ tasks: tasks.filter(t => t.id !== id) });
    Storage.saveTasks(State.get().tasks);
    Renderer.renderAll();

    Toast.show('Task deleted', {
      type: 'info',
      duration: 5000,
      undoLabel: 'Undo',
      onUndo: _undoLastAction,
    });
  };

  /* ──────────────────────────────────
     UNDO
  ────────────────────────────────── */

  /**
   * Restore the last undone action from the undo stack
   */
  const _undoLastAction = () => {
    const { restored } = State.popUndo();
    if (!restored) {
      Toast.show('Nothing to undo', { type: 'info' });
      return;
    }
    Storage.saveTasks(State.get().tasks);
    Renderer.renderAll();
    Toast.show('Action undone ↩', { type: 'success' });
  };

  /** Public undo (keyboard shortcut Ctrl+Z) */
  const undo = () => {
    if (!State.canUndo()) { Toast.show('Nothing to undo', { type: 'info' }); return; }
    _undoLastAction();
  };

  /* ──────────────────────────────────
     BULK ACTIONS
  ────────────────────────────────── */

  /**
   * Remove all completed tasks
   */
  const clearCompleted = () => {
    const { tasks } = State.get();
    const completed = tasks.filter(t => t.completed);
    if (completed.length === 0) { Toast.show('No completed tasks', { type: 'info' }); return; }
    State.pushUndo('clear completed');
    State.set({ tasks: tasks.filter(t => !t.completed) });
    Storage.saveTasks(State.get().tasks);
    Renderer.renderAll();
    Toast.show(`Cleared ${completed.length} task${completed.length > 1 ? 's' : ''}`, {
      type: 'success', duration: 4500, undoLabel: 'Undo', onUndo: _undoLastAction,
    });
  };

  /**
   * Delete all selected (checked) tasks
   */
  const deleteSelected = async () => {
    const checked = [...Dom.taskList.querySelectorAll('.task-select:checked')];
    if (checked.length === 0) { Toast.show('No tasks selected', { type: 'info' }); return; }

    const confirmed = await Modal.confirm(
      `Delete ${checked.length} Task${checked.length > 1 ? 's' : ''}?`,
      'Selected tasks will be permanently removed.',
      'Delete All'
    );
    if (!confirmed) return;

    const ids = new Set(checked.map(cb => cb.closest('.task-card')?.getAttribute('data-id')));
    State.pushUndo(`delete ${checked.length} tasks`);
    const { tasks } = State.get();
    State.set({ tasks: tasks.filter(t => !ids.has(t.id)) });
    Storage.saveTasks(State.get().tasks);
    Renderer.renderAll();
    Toast.show(`Deleted ${checked.length} task${checked.length > 1 ? 's' : ''}`, {
      type: 'info', duration: 5000, undoLabel: 'Undo', onUndo: _undoLastAction,
    });
  };

  /**
   * Select or deselect all visible task checkboxes
   */
  const toggleSelectAll = () => {
    const checkboxes = [...Dom.taskList.querySelectorAll('.task-select')];
    const allChecked = checkboxes.every(cb => cb.checked);
    checkboxes.forEach(cb => { cb.checked = !allChecked; });
  };

  /* ──────────────────────────────────
     SUBTASKS
  ────────────────────────────────── */

  /**
   * Open the subtask modal for a task
   * @param {string} id
   */
  const openSubtasks = (id) => {
    const { tasks } = State.get();
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    State.set({ subtaskOpenId: id });
    Renderer.renderSubtasks(task);
    Dom.subtaskModal.classList.remove('hidden');
    Dom.subtaskInput.focus();
  };

  /** Close the subtask modal */
  const closeSubtasks = () => {
    Dom.subtaskModal.classList.add('hidden');
    State.set({ subtaskOpenId: null });
  };

  /** Add a new subtask to the open task */
  const addSubtask = () => {
    const title = Dom.subtaskInput.value.trim();
    if (!title) return;
    const { tasks, subtaskOpenId } = State.get();
    const taskIdx = tasks.findIndex(t => t.id === subtaskOpenId);
    if (taskIdx < 0) return;

    const updated = Helpers.deepClone(tasks);
    updated[taskIdx].subtasks.push({ id: Helpers.uid('sub'), title, completed: false });

    State.set({ tasks: updated });
    Dom.subtaskInput.value = '';
    Storage.saveTasks(State.get().tasks);
    Renderer.renderSubtasks(State.get().tasks[taskIdx]);
    Renderer.renderList(); // refresh mini bar
  };

  /**
   * Toggle a subtask's completion
   * @param {string} taskId
   * @param {string} subId
   */
  const toggleSubtask = (taskId, subId) => {
    const { tasks } = State.get();
    const updated = tasks.map(t => {
      if (t.id !== taskId) return t;
      return { ...t, subtasks: t.subtasks.map(s => s.id === subId ? { ...s, completed: !s.completed } : s) };
    });
    State.set({ tasks: updated });
    Storage.saveTasks(State.get().tasks);
    const task = State.get().tasks.find(t => t.id === taskId);
    Renderer.renderSubtasks(task);
    Renderer.renderList();
  };

  /**
   * Delete a subtask
   * @param {string} taskId
   * @param {string} subId
   */
  const deleteSubtask = (taskId, subId) => {
    const { tasks } = State.get();
    const updated = tasks.map(t => {
      if (t.id !== taskId) return t;
      return { ...t, subtasks: t.subtasks.filter(s => s.id !== subId) };
    });
    State.set({ tasks: updated });
    Storage.saveTasks(State.get().tasks);
    const task = State.get().tasks.find(t => t.id === taskId);
    Renderer.renderSubtasks(task);
    Renderer.renderList();
  };

  /* ──────────────────────────────────
     IMPORT / EXPORT
  ────────────────────────────────── */

  /** Export all tasks as a downloaded JSON file */
  const exportTasks = () => {
    const { tasks } = State.get();
    if (tasks.length === 0) { Toast.show('No tasks to export', { type: 'info' }); return; }
    Storage.exportJSON(tasks);
    Toast.show(`Exported ${tasks.length} task${tasks.length > 1 ? 's' : ''}`, { type: 'success' });
  };

  /** Open the import modal */
  const openImport = () => {
    Dom.importTextarea.value = '';
    Dom.importModal.classList.remove('hidden');
    Dom.importTextarea.focus();
  };

  /** Close the import modal */
  const closeImport = () => Dom.importModal.classList.add('hidden');

  /**
   * Process and import tasks from the textarea JSON
   */
  const confirmImport = () => {
    const json = Dom.importTextarea.value.trim();
    if (!json) { Toast.show('Please paste or upload JSON data', { type: 'error' }); return; }

    const { tasks: imported, error } = Storage.parseImport(json);
    if (error) { Toast.show(error, { type: 'error', duration: 4000 }); return; }

    State.pushUndo('import');
    const { tasks } = State.get();

    // Merge: skip tasks with duplicate IDs
    const existingIds = new Set(tasks.map(t => t.id));
    const newTasks    = imported.filter(t => !existingIds.has(t.id));

    State.set({ tasks: [...newTasks, ...tasks] });
    Storage.saveTasks(State.get().tasks);
    closeImport();
    Renderer.renderAll();
    Toast.show(`Imported ${newTasks.length} new task${newTasks.length !== 1 ? 's' : ''}`, { type: 'success' });
  };

  return Object.freeze({
    addTask, toggleTask, startInlineEdit, deleteTask, undo,
    clearCompleted, deleteSelected, toggleSelectAll,
    openSubtasks, closeSubtasks, addSubtask, toggleSubtask, deleteSubtask,
    exportTasks, openImport, closeImport, confirmImport,
  });
})();
