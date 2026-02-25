

'use strict';


const State = {
  tasks: [],           // Array of task objects
  filter: 'all',       // 'all' | 'active' | 'completed'
  sort: 'default',     // 'default' | 'priority' | 'date' | 'alpha' | 'created'
  search: '',          // search query string
  activeCategory: 'all', // current category filter
  theme: 'dark',       // 'dark' | 'light'
  draggingId: null,    // id of task being dragged
  subtaskOpenId: null, // id of task whose subtasks are open
};


const Storage = {
  TASKS_KEY: 'taskflow_tasks',
  THEME_KEY: 'taskflow_theme',

  /** Load tasks from localStorage */
  loadTasks() {
    try {
      return JSON.parse(localStorage.getItem(this.TASKS_KEY)) || [];
    } catch { return []; }
  },

  /** Save tasks to localStorage */
  saveTasks(tasks) {
    localStorage.setItem(this.TASKS_KEY, JSON.stringify(tasks));
  },

  /** Load saved theme preference */
  loadTheme() {
    return localStorage.getItem(this.THEME_KEY) || 'dark';
  },

  /** Save theme preference */
  saveTheme(theme) {
    localStorage.setItem(this.THEME_KEY, theme);
  },
};

/* ════════════════════════════════════════
   MODULE: TaskFactory
   Creates a new task object
════════════════════════════════════════ */
const TaskFactory = {
  /**
   * @param {string} title
   * @param {object} opts - priority, category, dueDate, tags
   * @returns {object} task
   */
  create(title, { priority = 'medium', category = 'work', dueDate = '', tags = [] } = {}) {
    return {
      id: `task_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      title: title.trim(),
      completed: false,
      priority,        // 'low' | 'medium' | 'high'
      category,
      dueDate,
      tags,
      subtasks: [],    // [{ id, title, completed }]
      createdAt: Date.now(),
    };
  },
};


const Dom = {
  // Input
  taskInput:       document.getElementById('task-input'),
  addBtn:          document.getElementById('add-btn'),
  prioritySelect:  document.getElementById('priority-select'),
  categorySelect:  document.getElementById('category-select'),
  dueDateInput:    document.getElementById('due-date'),
  tagsInput:       document.getElementById('tags-input'),

  // Controls
  searchInput:     document.getElementById('search-input'),
  sortSelect:      document.getElementById('sort-select'),
  filterTabs:      document.querySelectorAll('.filter-tab'),
  bulkClearDone:   document.getElementById('bulk-clear-done'),
  bulkDeleteSel:   document.getElementById('bulk-delete-selected'),

  // List
  taskList:        document.getElementById('task-list'),
  emptyState:      document.getElementById('empty-state'),

  // Stats
  statTotal:       document.getElementById('stat-total'),
  statPending:     document.getElementById('stat-pending'),
  statDone:        document.getElementById('stat-done'),
  progressBar:     document.getElementById('progress-bar'),
  progressPct:     document.getElementById('progress-pct'),

  // Theme
  themeToggle:     document.getElementById('theme-toggle'),
  themeIcon:       document.getElementById('theme-icon'),
  themeToggleMob:  document.getElementById('theme-toggle-mobile'),
  themeIconMob:    document.getElementById('theme-icon-mobile'),

  // Sidebar / mobile
  sidebar:         document.getElementById('sidebar'),
  hamburger:       document.getElementById('hamburger'),
  sidebarOverlay:  document.getElementById('sidebar-overlay'),

  // Category nav items
  catItems:        document.querySelectorAll('.cat-item'),

  // Confirmation modal
  modalOverlay:    document.getElementById('modal-overlay'),
  modalTitle:      document.getElementById('modal-title'),
  modalMessage:    document.getElementById('modal-message'),
  modalConfirm:    document.getElementById('modal-confirm'),
  modalCancel:     document.getElementById('modal-cancel'),

  // Subtask modal
  subtaskModal:    document.getElementById('subtask-modal'),
  subtaskInput:    document.getElementById('subtask-input'),
  subtaskAddBtn:   document.getElementById('subtask-add-btn'),
  subtaskList:     document.getElementById('subtask-list'),
  subtaskTitle:    document.getElementById('subtask-task-title'),
  subtaskClose:    document.getElementById('subtask-modal-close'),

  // Toast
  toast:           document.getElementById('toast'),
};

const Toast = {
  _timer: null,

  show(message, duration = 2400) {
    Dom.toast.textContent = message;
    Dom.toast.classList.add('show');
    clearTimeout(this._timer);
    this._timer = setTimeout(() => Dom.toast.classList.remove('show'), duration);
  },
};


const Modal = {
  _resolveFn: null,

  /**
   * Show modal and return a promise resolving to true (confirm) or false (cancel)
   * @param {string} title
   * @param {string} message
   * @returns {Promise<boolean>}
   */
  confirm(title = 'Are you sure?', message = 'This cannot be undone.') {
    Dom.modalTitle.textContent = title;
    Dom.modalMessage.textContent = message;
    Dom.modalOverlay.classList.remove('hidden');
    Dom.modalConfirm.focus();

    return new Promise((resolve) => {
      this._resolveFn = resolve;
    });
  },

  resolve(value) {
    Dom.modalOverlay.classList.add('hidden');
    if (this._resolveFn) { this._resolveFn(value); this._resolveFn = null; }
  },
};


const Theme = {
  ICONS: { dark: '☀', light: '☾' },

  init() {
    State.theme = Storage.loadTheme();
    this.apply();
  },

  toggle() {
    State.theme = State.theme === 'dark' ? 'light' : 'dark';
    Storage.saveTheme(State.theme);
    this.apply();
  },

  apply() {
    document.documentElement.setAttribute('data-theme', State.theme);
    const icon = this.ICONS[State.theme];
    Dom.themeIcon.textContent = icon;
    Dom.themeIconMob.textContent = icon;
  },
};


const Filters = {
  PRIORITY_ORDER: { high: 0, medium: 1, low: 2 },

  /** Returns tasks matching current filter, search, category, sorted */
  getVisible() {
    let tasks = [...State.tasks];

    // Category filter
    if (State.activeCategory !== 'all') {
      tasks = tasks.filter(t => t.category === State.activeCategory);
    }

    // Status filter
    if (State.filter === 'active')    tasks = tasks.filter(t => !t.completed);
    if (State.filter === 'completed') tasks = tasks.filter(t =>  t.completed);

    // Search
    if (State.search) {
      const q = State.search.toLowerCase();
      tasks = tasks.filter(t =>
        t.title.toLowerCase().includes(q) ||
        t.tags.some(tag => tag.toLowerCase().includes(q)) ||
        t.category.toLowerCase().includes(q)
      );
    }

    // Sort
    switch (State.sort) {
      case 'priority':
        tasks.sort((a, b) =>
          (this.PRIORITY_ORDER[a.priority] ?? 1) - (this.PRIORITY_ORDER[b.priority] ?? 1)
        );
        break;
      case 'date':
        tasks.sort((a, b) => {
          if (!a.dueDate && !b.dueDate) return 0;
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        });
        break;
      case 'alpha':
        tasks.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'created':
        tasks.sort((a, b) => b.createdAt - a.createdAt);
        break;
      default:
        break; // keep insertion order
    }

    return tasks;
  },
};


const Renderer = {

  /** Re-render the entire task list */
  renderList() {
    const visible = Filters.getVisible();
    Dom.taskList.innerHTML = '';

    if (visible.length === 0) {
      Dom.emptyState.classList.remove('hidden');
    } else {
      Dom.emptyState.classList.add('hidden');
      visible.forEach(task => {
        Dom.taskList.appendChild(this.buildCard(task));
      });
    }

    this.renderStats();
    this.renderCategoryCounts();
  },

  /** Build a single task card element */
  buildCard(task) {
    const li = document.createElement('li');
    li.className = `task-card${task.completed ? ' completed' : ''}`;
    li.setAttribute('data-id', task.id);
    li.setAttribute('data-priority', task.priority);
    li.setAttribute('draggable', 'true');

    // Due date status
    const dueInfo = this.getDueInfo(task.dueDate);

    // Subtask progress
    const subTotal = task.subtasks.length;
    const subDone = task.subtasks.filter(s => s.completed).length;
    const subPct = subTotal ? Math.round((subDone / subTotal) * 100) : 0;

    li.innerHTML = `
      <!-- Drag handle -->
      <span class="drag-handle" title="Drag to reorder">⠿</span>

      <!-- Select checkbox (for bulk actions) -->
      <input type="checkbox" class="task-select" title="Select task" aria-label="Select task" />

      <!-- Complete toggle -->
      <button class="task-check${task.completed ? ' checked' : ''}"
        data-action="toggle"
        aria-label="${task.completed ? 'Mark incomplete' : 'Mark complete'}"
        title="Toggle complete"
      ></button>

      <!-- Body -->
      <div class="task-body">
        <div class="task-title">${this.escHtml(task.title)}</div>

        <!-- Meta badges -->
        <div class="task-meta">
          <span class="priority-badge ${task.priority}">${task.priority}</span>
          <span class="cat-badge">${task.category}</span>
          ${dueInfo ? `<span class="due-badge ${dueInfo.cls}">📅 ${dueInfo.text}</span>` : ''}
          ${task.tags.map(tag => `<span class="tag-badge">#${this.escHtml(tag)}</span>`).join('')}
        </div>

        <!-- Subtask mini progress -->
        ${subTotal > 0 ? `
          <div class="subtask-progress">${subDone}/${subTotal} subtasks</div>
          <div class="subtask-mini-bar">
            <div class="subtask-mini-fill" style="width:${subPct}%"></div>
          </div>
        ` : ''}
      </div>

      <!-- Action buttons -->
      <div class="task-actions">
        <button class="icon-btn subtask-btn" data-action="subtasks" title="Subtasks">⊕</button>
        <button class="icon-btn edit" data-action="edit" title="Edit (double-click)">✎</button>
        <button class="icon-btn delete" data-action="delete" title="Delete">✕</button>
      </div>
    `;

    // Inline edit on double-click title
    li.querySelector('.task-title').addEventListener('dblclick', () => {
      Actions.startEdit(li, task);
    });

    // Drag events
    DragDrop.attachCard(li, task.id);

    return li;
  },

  /** Returns due date display info */
  getDueInfo(dueDate) {
    if (!dueDate) return null;
    const due = new Date(dueDate + 'T00:00:00');
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const diff = Math.round((due - now) / 86400000);

    const fmt = due.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    if (diff < 0)  return { text: `${fmt} (overdue)`, cls: 'overdue' };
    if (diff === 0) return { text: 'Due today', cls: 'soon' };
    if (diff <= 2) return { text: `Due in ${diff}d`, cls: 'soon' };
    return { text: fmt, cls: '' };
  },

  /** Update stat numbers and progress bar */
  renderStats() {
    const total = State.tasks.length;
    const done  = State.tasks.filter(t => t.completed).length;
    const pend  = total - done;
    const pct   = total ? Math.round((done / total) * 100) : 0;

    Dom.statTotal.textContent   = total;
    Dom.statPending.textContent = pend;
    Dom.statDone.textContent    = done;
    Dom.progressBar.style.width = `${pct}%`;
    Dom.progressPct.textContent = `${pct}%`;
  },

  /** Update category counts in sidebar */
  renderCategoryCounts() {
    const cats = ['all', 'work', 'personal', 'health', 'finance', 'other'];
    cats.forEach(cat => {
      const el = document.getElementById(`cat-count-${cat}`);
      if (!el) return;
      const count = cat === 'all'
        ? State.tasks.length
        : State.tasks.filter(t => t.category === cat).length;
      el.textContent = count;
    });
  },

  /** Render subtask modal list */
  renderSubtasks(task) {
    Dom.subtaskTitle.textContent = task.title;
    Dom.subtaskList.innerHTML = '';
    task.subtasks.forEach(sub => {
      const li = document.createElement('li');
      li.className = `subtask-item${sub.completed ? ' done' : ''}`;
      li.setAttribute('data-sub-id', sub.id);
      li.innerHTML = `
        <button class="subtask-check${sub.completed ? ' done' : ''}"
          data-sub-action="toggle" aria-label="Toggle subtask"
        >${sub.completed ? '✓' : ''}</button>
        <span>${this.escHtml(sub.title)}</span>
        <button class="icon-btn delete" data-sub-action="delete" aria-label="Delete subtask">✕</button>
      `;
      Dom.subtaskList.appendChild(li);
    });
  },

  /** Escape HTML to prevent XSS */
  escHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },
};


const Actions = {

  /** Add a new task from the input form */
  addTask() {
    const title = Dom.taskInput.value.trim();
    if (!title) {
      Dom.taskInput.focus();
      Dom.taskInput.classList.add('shake');
      setTimeout(() => Dom.taskInput.classList.remove('shake'), 500);
      Toast.show('⚠ Task title cannot be empty.');
      return;
    }

    const tags = Dom.tagsInput.value
      .split(',')
      .map(t => t.trim())
      .filter(Boolean);

    const task = TaskFactory.create(title, {
      priority: Dom.prioritySelect.value,
      category: Dom.categorySelect.value,
      dueDate:  Dom.dueDateInput.value,
      tags,
    });

    State.tasks.unshift(task);
    Storage.saveTasks(State.tasks);
    Renderer.renderList();
    Toast.show('✦ Task added!');

    // Reset inputs
    Dom.taskInput.value  = '';
    Dom.tagsInput.value  = '';
    Dom.dueDateInput.value = '';
    Dom.taskInput.focus();
  },

  /** Toggle task completion */
  toggleTask(id) {
    const task = State.tasks.find(t => t.id === id);
    if (!task) return;
    task.completed = !task.completed;
    Storage.saveTasks(State.tasks);
    Renderer.renderList();
    Toast.show(task.completed ? '✓ Marked complete!' : '↩ Marked active.');
  },

  /** Start inline editing of a task title */
  startEdit(li, task) {
    const titleEl = li.querySelector('.task-title');
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'task-edit-input';
    input.value = task.title;
    titleEl.replaceWith(input);
    input.focus();
    input.select();

    const finish = () => {
      const newTitle = input.value.trim();
      if (newTitle && newTitle !== task.title) {
        task.title = newTitle;
        Storage.saveTasks(State.tasks);
        Toast.show('✎ Task updated.');
      }
      Renderer.renderList();
    };

    input.addEventListener('blur', finish);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); finish(); }
      if (e.key === 'Escape') { Renderer.renderList(); } // cancel
    });
  },

  /** Delete a task (with confirmation modal) */
  async deleteTask(id) {
    const task = State.tasks.find(t => t.id === id);
    if (!task) return;

    const confirmed = await Modal.confirm(
      'Delete Task?',
      `"${task.title.slice(0, 50)}${task.title.length > 50 ? '…' : ''}" will be permanently deleted.`
    );
    if (!confirmed) return;

    // Animate removal
    const card = Dom.taskList.querySelector(`[data-id="${id}"]`);
    if (card) {
      card.classList.add('removing');
      setTimeout(() => {
        State.tasks = State.tasks.filter(t => t.id !== id);
        Storage.saveTasks(State.tasks);
        Renderer.renderList();
        Toast.show('🗑 Task deleted.');
      }, 280);
    } else {
      State.tasks = State.tasks.filter(t => t.id !== id);
      Storage.saveTasks(State.tasks);
      Renderer.renderList();
      Toast.show('🗑 Task deleted.');
    }
  },

  /** Delete all completed tasks */
  clearCompleted() {
    const count = State.tasks.filter(t => t.completed).length;
    if (count === 0) { Toast.show('No completed tasks to clear.'); return; }
    State.tasks = State.tasks.filter(t => !t.completed);
    Storage.saveTasks(State.tasks);
    Renderer.renderList();
    Toast.show(`✓ Cleared ${count} completed task${count > 1 ? 's' : ''}.`);
  },

  /** Delete all selected tasks */
  async deleteSelected() {
    const checked = [...Dom.taskList.querySelectorAll('.task-select:checked')];
    if (checked.length === 0) { Toast.show('No tasks selected.'); return; }

    const confirmed = await Modal.confirm(
      `Delete ${checked.length} Task${checked.length > 1 ? 's' : ''}?`,
      'Selected tasks will be permanently deleted.'
    );
    if (!confirmed) return;

    const ids = checked.map(cb => cb.closest('.task-card').getAttribute('data-id'));
    State.tasks = State.tasks.filter(t => !ids.includes(t.id));
    Storage.saveTasks(State.tasks);
    Renderer.renderList();
    Toast.show(`🗑 Deleted ${ids.length} task${ids.length > 1 ? 's' : ''}.`);
  },

  openSubtasks(id) {
    const task = State.tasks.find(t => t.id === id);
    if (!task) return;
    State.subtaskOpenId = id;
    Renderer.renderSubtasks(task);
    Dom.subtaskModal.classList.remove('hidden');
    Dom.subtaskInput.focus();
  },

  closeSubtasks() {
    Dom.subtaskModal.classList.add('hidden');
    State.subtaskOpenId = null;
  },

  addSubtask() {
    const title = Dom.subtaskInput.value.trim();
    if (!title) return;
    const task = State.tasks.find(t => t.id === State.subtaskOpenId);
    if (!task) return;

    task.subtasks.push({
      id: `sub_${Date.now()}`,
      title,
      completed: false,
    });
    Dom.subtaskInput.value = '';
    Storage.saveTasks(State.tasks);
    Renderer.renderSubtasks(task);
    Renderer.renderList();
  },

  toggleSubtask(taskId, subId) {
    const task = State.tasks.find(t => t.id === taskId);
    if (!task) return;
    const sub = task.subtasks.find(s => s.id === subId);
    if (!sub) return;
    sub.completed = !sub.completed;
    Storage.saveTasks(State.tasks);
    Renderer.renderSubtasks(task);
    Renderer.renderList();
  },

  deleteSubtask(taskId, subId) {
    const task = State.tasks.find(t => t.id === taskId);
    if (!task) return;
    task.subtasks = task.subtasks.filter(s => s.id !== subId);
    Storage.saveTasks(State.tasks);
    Renderer.renderSubtasks(task);
    Renderer.renderList();
  },
};


const DragDrop = {

  attachCard(li, id) {
    li.addEventListener('dragstart', (e) => {
      State.draggingId = id;
      li.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
    });

    li.addEventListener('dragend', () => {
      li.classList.remove('dragging');
      document.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
      State.draggingId = null;
    });

    li.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      if (id !== State.draggingId) li.classList.add('drag-over');
    });

    li.addEventListener('dragleave', () => {
      li.classList.remove('drag-over');
    });

    li.addEventListener('drop', (e) => {
      e.preventDefault();
      li.classList.remove('drag-over');

      const dragId  = State.draggingId;
      const dropId  = id;
      if (dragId === dropId) return;

      // Reorder in State.tasks
      const fromIdx = State.tasks.findIndex(t => t.id === dragId);
      const toIdx   = State.tasks.findIndex(t => t.id === dropId);
      if (fromIdx < 0 || toIdx < 0) return;

      const [removed] = State.tasks.splice(fromIdx, 1);
      State.tasks.splice(toIdx, 0, removed);
      Storage.saveTasks(State.tasks);
      Renderer.renderList();
    });
  },
};

const EventBus = {
  init() {
    /* ── Input actions ── */
    Dom.addBtn.addEventListener('click', () => Actions.addTask());

    Dom.taskInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') Actions.addTask();
    });

    /* ── Task list delegation ── */
    Dom.taskList.addEventListener('click', (e) => {
      const card = e.target.closest('.task-card');
      if (!card) return;
      const id = card.getAttribute('data-id');
      const action = e.target.closest('[data-action]')?.getAttribute('data-action');

      if (action === 'toggle')   Actions.toggleTask(id);
      if (action === 'delete')   Actions.deleteTask(id);
      if (action === 'edit')     Actions.startEdit(card, State.tasks.find(t => t.id === id));
      if (action === 'subtasks') Actions.openSubtasks(id);
    });

    /* ── Filter tabs ── */
    Dom.filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        Dom.filterTabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        State.filter = tab.getAttribute('data-filter');
        Renderer.renderList();
      });
    });

    /* ── Search ── */
    Dom.searchInput.addEventListener('input', (e) => {
      State.search = e.target.value.trim();
      Renderer.renderList();
    });

    /* ── Sort ── */
    Dom.sortSelect.addEventListener('change', (e) => {
      State.sort = e.target.value;
      Renderer.renderList();
    });

    /* ── Bulk actions ── */
    Dom.bulkClearDone.addEventListener('click', () => Actions.clearCompleted());
    Dom.bulkDeleteSel.addEventListener('click', () => Actions.deleteSelected());

    /* ── Theme toggles ── */
    Dom.themeToggle.addEventListener('click', () => Theme.toggle());
    Dom.themeToggleMob?.addEventListener('click', () => Theme.toggle());

    /* ── Mobile sidebar ── */
    Dom.hamburger?.addEventListener('click', () => {
      Dom.sidebar.classList.toggle('open');
      Dom.sidebarOverlay.classList.toggle('hidden');
    });
    Dom.sidebarOverlay?.addEventListener('click', () => {
      Dom.sidebar.classList.remove('open');
      Dom.sidebarOverlay.classList.add('hidden');
    });

    /* ── Category nav ── */
    Dom.catItems.forEach(item => {
      item.addEventListener('click', () => {
        Dom.catItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        State.activeCategory = item.getAttribute('data-cat');
        Renderer.renderList();
        // On mobile close sidebar after category select
        Dom.sidebar.classList.remove('open');
        Dom.sidebarOverlay.classList.add('hidden');
      });
    });

    /* ── Modal buttons ── */
    Dom.modalConfirm.addEventListener('click', () => Modal.resolve(true));
    Dom.modalCancel.addEventListener('click',  () => Modal.resolve(false));
    Dom.modalOverlay.addEventListener('click', (e) => {
      if (e.target === Dom.modalOverlay) Modal.resolve(false);
    });

    /* ── Subtask modal ── */
    Dom.subtaskAddBtn.addEventListener('click', () => Actions.addSubtask());
    Dom.subtaskInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') Actions.addSubtask();
    });
    Dom.subtaskClose.addEventListener('click', () => Actions.closeSubtasks());
    Dom.subtaskModal.addEventListener('click', (e) => {
      if (e.target === Dom.subtaskModal) Actions.closeSubtasks();
    });

    // Subtask list delegation
    Dom.subtaskList.addEventListener('click', (e) => {
      const li = e.target.closest('.subtask-item');
      if (!li) return;
      const subId = li.getAttribute('data-sub-id');
      const subAction = e.target.closest('[data-sub-action]')?.getAttribute('data-sub-action');
      if (subAction === 'toggle') Actions.toggleSubtask(State.subtaskOpenId, subId);
      if (subAction === 'delete') Actions.deleteSubtask(State.subtaskOpenId, subId);
    });

    /* ── Keyboard Shortcuts ── */
    document.addEventListener('keydown', (e) => {
      // Ctrl+F → focus search
      if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        Dom.searchInput.focus();
      }
      // Ctrl+D → toggle dark mode
      if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        Theme.toggle();
      }
      // Escape → close modals
      if (e.key === 'Escape') {
        Modal.resolve(false);
        Actions.closeSubtasks();
      }
    });
  },
};


const App = {
  init() {
    // Load saved data
    State.tasks = Storage.loadTasks();
    Theme.init();

    // Bind events
    EventBus.init();

    // Initial render
    Renderer.renderList();

    // Set today as min date for due dates
    const today = new Date().toISOString().split('T')[0];
    Dom.dueDateInput.setAttribute('min', today);

    console.log('%c✦ TaskFlow initialized ', 'background:#f59e0b;color:#0d0d0f;padding:4px 10px;border-radius:6px;font-weight:700;');
  },
};

// ── Bootstrap ──
document.addEventListener('DOMContentLoaded', () => App.init());
