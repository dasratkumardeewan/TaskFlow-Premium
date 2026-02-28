/**
 * ═══════════════════════════════════════
 * modules/dragdrop.js — HTML5 Drag & Drop
 * Reorders tasks with visual feedback
 * ═══════════════════════════════════════
 */
'use strict';

const DragDrop = (() => {
  /**
   * Attach drag events to a task card element
   * @param {HTMLLIElement} li
   * @param {string} id - task id
   */
  const attachCard = (li, id) => {
    li.addEventListener('dragstart', (e) => {
      State.set({ draggingId: id });
      li.classList.add('is-dragging');
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', id);
    });

    li.addEventListener('dragend', () => {
      li.classList.remove('is-dragging');
      document.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
      State.set({ draggingId: null });
    });

    li.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      const { draggingId } = State.get();
      if (id !== draggingId) li.classList.add('drag-over');
    });

    li.addEventListener('dragleave', (e) => {
      // Only remove if leaving the card entirely (not entering a child)
      if (!li.contains(e.relatedTarget)) li.classList.remove('drag-over');
    });

    li.addEventListener('drop', (e) => {
      e.preventDefault();
      li.classList.remove('drag-over');

      const { draggingId, tasks } = State.get();
      if (!draggingId || draggingId === id) return;

      const fromIdx = tasks.findIndex(t => t.id === draggingId);
      const toIdx   = tasks.findIndex(t => t.id === id);
      if (fromIdx < 0 || toIdx < 0) return;

      // Reorder immutably
      const reordered = [...tasks];
      const [moved]   = reordered.splice(fromIdx, 1);
      reordered.splice(toIdx, 0, moved);

      State.set({ tasks: reordered });
      Storage.saveTasks(State.get().tasks);
      Renderer.renderList();
    });
  };

  return Object.freeze({ attachCard });
})();
