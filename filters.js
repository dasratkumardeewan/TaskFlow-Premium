/**
 * ═══════════════════════════════════════
 * modules/filters.js — Filtering & Sorting
 * Pure functions operating on task arrays
 * ═══════════════════════════════════════
 */
'use strict';

const Filters = (() => {
  const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 };

  /**
   * Apply category filter to task array
   * @param {object[]} tasks
   * @param {string} category
   * @returns {object[]}
   */
  const byCategory = (tasks, category) =>
    category === 'all' ? tasks : tasks.filter(t => t.category === category);

  /**
   * Apply status filter to task array
   * @param {object[]} tasks
   * @param {'all'|'active'|'completed'} filter
   * @returns {object[]}
   */
  const byStatus = (tasks, filter) => {
    if (filter === 'active')    return tasks.filter(t => !t.completed);
    if (filter === 'completed') return tasks.filter(t =>  t.completed);
    return tasks;
  };

  /**
   * Apply search query to task array
   * Searches title, tags, and category
   * @param {object[]} tasks
   * @param {string} query
   * @returns {object[]}
   */
  const bySearch = (tasks, query) => {
    if (!query) return tasks;
    const q = query.toLowerCase();
    return tasks.filter(t =>
      t.title.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.tags.some(tag => tag.toLowerCase().includes(q))
    );
  };

  /**
   * Sort a task array by the given method
   * @param {object[]} tasks
   * @param {string} method
   * @returns {object[]}
   */
  const sort = (tasks, method) => {
    const arr = [...tasks];
    switch (method) {
      case 'priority':
        return arr.sort((a, b) =>
          (PRIORITY_ORDER[a.priority] ?? 1) - (PRIORITY_ORDER[b.priority] ?? 1)
        );
      case 'date':
        return arr.sort((a, b) => {
          if (!a.dueDate && !b.dueDate) return 0;
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        });
      case 'alpha':
        return arr.sort((a, b) => a.title.localeCompare(b.title));
      case 'created':
        return arr.sort((a, b) => b.createdAt - a.createdAt);
      default:
        return arr;
    }
  };

  /**
   * Get the full visible task list based on current state
   * Applies: category → status → search → sort
   * @returns {object[]}
   */
  const getVisible = () => {
    const { tasks, activeCategory, filter, search, sort: sortMethod } = State.get();
    return sort(
      bySearch(
        byStatus(
          byCategory(tasks, activeCategory),
          filter
        ),
        search
      ),
      sortMethod
    );
  };

  /**
   * Get count of tasks per category
   * @param {object[]} tasks
   * @returns {object} - { all: n, work: n, ... }
   */
  const getCategoryCounts = (tasks) => {
    const counts = { all: tasks.length, work: 0, personal: 0, health: 0, finance: 0, other: 0 };
    tasks.forEach(t => {
      if (counts[t.category] !== undefined) counts[t.category]++;
    });
    return counts;
  };

  return Object.freeze({ getVisible, getCategoryCounts, byCategory, byStatus, bySearch, sort });
})();
