/**
 * ═══════════════════════════════════════
 * modules/renderer.js — DOM Rendering
 * All UI updates flow through here
 * ═══════════════════════════════════════
 */
'use strict';

const Renderer = (() => {
  let _prevTotal = 0;

  /**
   * Main render entry point — rebuilds task list + all stats
   */
  const renderAll = () => {
    renderList();
    renderStats();
    renderCategoryCounts();
    renderPageSubtitle();
  };

  /**
   * Render the visible task list
   * Uses DocumentFragment for efficient batch DOM insertion
   */
  const renderList = () => {
    const visible = Filters.getVisible();
    const frag    = document.createDocumentFragment();

    Dom.taskList.innerHTML = '';

    if (visible.length === 0) {
      _showEmptyState();
    } else {
      Dom.emptyState.classList.add('hidden');
      visible.forEach((task, i) => {
        const li = _buildCard(task);
        // Stagger animation delay
        li.style.animationDelay = `${i * 30}ms`;
        frag.appendChild(li);
      });
      Dom.taskList.appendChild(frag);
    }
  };

  /**
   * Render stats panel + progress bar
   */
  const renderStats = () => {
    const { tasks } = State.get();
    const total = tasks.length;
    const done  = tasks.filter(t => t.completed).length;
    const pend  = total - done;
    const pct   = total ? Math.round((done / total) * 100) : 0;

    // Pop animation when count changes
    if (total !== _prevTotal) {
      Dom.statTotal.classList.remove('pop');
      void Dom.statTotal.offsetWidth; // reflow
      Dom.statTotal.classList.add('pop');
      _prevTotal = total;
    }

    Dom.statTotal.textContent   = total;
    Dom.statPending.textContent = pend;
    Dom.statDone.textContent    = done;

    Dom.progressBar.style.width = `${pct}%`;
    Dom.progressPct.textContent = `${pct}%`;
    Dom.progressTrack.setAttribute('aria-valuenow', pct);
  };

  /**
   * Update category badge counts
   */
  const renderCategoryCounts = () => {
    const { tasks } = State.get();
    const counts    = Filters.getCategoryCounts(tasks);
    Object.entries(counts).forEach(([cat, n]) => {
      const el = document.getElementById(`cat-count-${cat}`);
      if (el) {
        el.textContent = n;
        el.setAttribute('aria-label', `${n} task${n !== 1 ? 's' : ''}`);
      }
    });
  };

  /**
   * Update page subtitle with context-aware message
   */
  const renderPageSubtitle = () => {
    if (!Dom.pageSubtitle) return;
    const { tasks } = State.get();
    const done = tasks.filter(t => t.completed).length;
    const total = tasks.length;
    if (total === 0) Dom.pageSubtitle.textContent = 'Ready to get things done?';
    else if (done === total) Dom.pageSubtitle.textContent = '🎉 All tasks complete!';
    else Dom.pageSubtitle.textContent = `${done} of ${total} tasks done — keep going!`;
  };

  /**
   * Build a single task card <li> element
   * @param {object} task
   * @returns {HTMLLIElement}
   */
  const _buildCard = (task) => {
    const li = document.createElement('li');
    li.className = `task-card${task.completed ? ' is-completed' : ''}`;
    li.setAttribute('data-id', task.id);
    li.setAttribute('data-priority', task.priority);
    li.setAttribute('draggable', 'true');
    li.setAttribute('role', 'listitem');

    const dueInfo     = Helpers.formatDueDate(task.dueDate);
    const subTotal    = task.subtasks.length;
    const subDone     = task.subtasks.filter(s => s.completed).length;
    const subPct      = subTotal ? Math.round((subDone / subTotal) * 100) : 0;

    li.innerHTML = `
      <!-- Drag handle -->
      <span class="drag-handle" aria-hidden="true" title="Drag to reorder">
        <span></span><span></span><span></span>
      </span>

      <!-- Selection checkbox -->
    

      <!-- Complete toggle -->
      <button class="task-check${task.completed ? ' is-checked' : ''}"
        data-action="toggle"
        aria-label="${task.completed ? 'Mark as incomplete' : 'Mark as complete'}"
        type="button">
        <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M2 6l3 3 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>

      <!-- Task body -->
      <div class="task-body">
        <div class="task-title">${Helpers.escHtml(task.title)}</div>

        <div class="task-meta">
          <span class="badge badge--priority-${task.priority}">${task.priority}</span>
          <span class="badge badge--cat">${task.category}</span>
          ${dueInfo ? `<span class="badge badge--due ${dueInfo.status}">📅 ${Helpers.escHtml(dueInfo.label)}</span>` : ''}
          ${task.tags.map(t => `<span class="badge badge--tag">#${Helpers.escHtml(t)}</span>`).join('')}
        </div>

        ${subTotal > 0 ? `
          <div class="subtask-mini">
            <div class="subtask-mini-label">${subDone}/${subTotal} subtasks</div>
            <div class="subtask-mini-track">
              <div class="subtask-mini-fill" style="width:${subPct}%"></div>
            </div>
          </div>
        ` : ''}
      </div>

      <!-- Actions -->
      <div class="task-actions" role="group" aria-label="Task actions">
        <button class="icon-btn icon-btn--sub"   data-action="subtasks" type="button" title="Manage subtasks" aria-label="Manage subtasks">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <button class="icon-btn icon-btn--edit"   data-action="edit"     type="button" title="Edit task (double-click)" aria-label="Edit task">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <button class="icon-btn icon-btn--delete" data-action="delete"   type="button" title="Delete task" aria-label="Delete task">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
    `;

    // Double-click to edit
    li.querySelector('.task-title').addEventListener('dblclick', () => {
      Actions.startInlineEdit(li, task);
    });

    // Attach drag events
    DragDrop.attachCard(li, task.id);

    return li;
  };

  /**
   * Show appropriate empty state based on context
   */
  const _showEmptyState = () => {
    const { search, filter, activeCategory } = State.get();
    Dom.emptyState.classList.remove('hidden');

    if (search) {
      Dom.emptyTitle.textContent    = 'No results found';
      Dom.emptySubtitle.textContent = `No tasks match "${search}". Try a different search.`;
    } else if (filter === 'completed') {
      Dom.emptyTitle.textContent    = 'No completed tasks';
      Dom.emptySubtitle.textContent = 'Complete a task and it will appear here.';
    } else if (filter === 'active') {
      Dom.emptyTitle.textContent    = '🎉 All done!';
      Dom.emptySubtitle.textContent = 'No active tasks remaining.';
    } else if (activeCategory !== 'all') {
      Dom.emptyTitle.textContent    = `No ${activeCategory} tasks`;
      Dom.emptySubtitle.textContent = 'Add a task with this category to see it here.';
    } else {
      Dom.emptyTitle.textContent    = 'All clear!';
      Dom.emptySubtitle.textContent = 'Add your first task above to get started.';
    }
  };

  /**
   * Render subtask modal content for a given task
   * @param {object} task
   */
  const renderSubtasks = (task) => {
    const total = task.subtasks.length;
    const done  = task.subtasks.filter(s => s.completed).length;
    const pct   = total ? Math.round((done / total) * 100) : 0;

    Dom.subtaskTaskTitle.textContent  = task.title;
    Dom.subtaskModalBar.style.width   = `${pct}%`;
    Dom.subtaskModalPct.textContent   = `${pct}%`;

    Dom.subtaskList.innerHTML = '';
    if (task.subtasks.length === 0) {
      Dom.subtaskList.innerHTML = `<li class="subtask-item" style="color:var(--text-3);justify-content:center;">No subtasks yet</li>`;
      return;
    }

    const frag = document.createDocumentFragment();
    task.subtasks.forEach(sub => {
      const li = document.createElement('li');
      li.className = `subtask-item${sub.completed ? ' is-done' : ''}`;
      li.setAttribute('data-sub-id', sub.id);
      li.innerHTML = `
        <button class="subtask-check-btn${sub.completed ? ' is-done' : ''}"
          data-sub-action="toggle" type="button"
          aria-label="${sub.completed ? 'Mark incomplete' : 'Mark complete'}">
          <svg viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <span class="subtask-item-text">${Helpers.escHtml(sub.title)}</span>
        <button class="icon-btn icon-btn--delete" data-sub-action="delete" type="button" aria-label="Delete subtask" style="width:24px;height:24px;">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" width="12" height="12">
            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
      `;
      frag.appendChild(li);
    });
    Dom.subtaskList.appendChild(frag);
  };

  return Object.freeze({ renderAll, renderList, renderStats, renderCategoryCounts, renderSubtasks });
})();
