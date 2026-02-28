/**
 * ═══════════════════════════════════════
 * utils/validator.js — Data Validation
 * Validates task objects from user input and storage
 * ═══════════════════════════════════════
 */
'use strict';

const Validator = (() => {
  const VALID_PRIORITIES  = ['low', 'medium', 'high'];
  const VALID_CATEGORIES  = ['work', 'personal', 'health', 'finance', 'other'];
  const MAX_TITLE_LENGTH  = 200;
  const MAX_TAG_LENGTH    = 30;
  const MAX_TAGS          = 8;

  /**
   * Validate a task title string
   * @param {string} title
   * @returns {{ valid: boolean, error?: string }}
   */
  const validateTitle = (title) => {
    if (typeof title !== 'string')                  return { valid: false, error: 'Title must be a string.' };
    const trimmed = title.trim();
    if (!trimmed)                                   return { valid: false, error: 'Task title cannot be empty.' };
    if (trimmed.length > MAX_TITLE_LENGTH)          return { valid: false, error: `Title must be under ${MAX_TITLE_LENGTH} characters.` };
    return { valid: true };
  };

  /**
   * Validate a parsed tag array
   * @param {string[]} tags
   * @returns {{ valid: boolean, error?: string, tags?: string[] }}
   */
  const validateTags = (tags) => {
    if (!Array.isArray(tags)) return { valid: false, error: 'Tags must be an array.' };
    const cleaned = tags
      .map(t => String(t).trim().toLowerCase().replace(/[^a-z0-9-_]/g, ''))
      .filter(Boolean)
      .slice(0, MAX_TAGS);

    if (cleaned.some(t => t.length > MAX_TAG_LENGTH)) {
      return { valid: false, error: `Each tag must be under ${MAX_TAG_LENGTH} characters.` };
    }
    return { valid: true, tags: cleaned };
  };

  /**
   * Parse a comma-separated tags string into a clean array
   * @param {string} rawStr
   * @returns {string[]}
   */
  const parseTags = (rawStr) => {
    const raw = typeof rawStr === 'string' ? rawStr : '';
    const arr = raw.split(',').map(t => t.trim()).filter(Boolean);
    const result = validateTags(arr);
    return result.valid ? result.tags : [];
  };

  /**
   * Validate and sanitize a full task object (from storage)
   * Returns null if the task is corrupt/invalid
   * @param {*} task
   * @returns {object|null}
   */
  const sanitizeTask = (task) => {
    if (!task || typeof task !== 'object') return null;

    const titleCheck = validateTitle(task.title);
    if (!titleCheck.valid) return null;

    return {
      id:        typeof task.id === 'string' && task.id   ? task.id : Helpers.uid('task'),
      title:     task.title.trim(),
      completed: Boolean(task.completed),
      priority:  VALID_PRIORITIES.includes(task.priority) ? task.priority : 'medium',
      category:  VALID_CATEGORIES.includes(task.category) ? task.category : 'other',
      dueDate:   typeof task.dueDate === 'string'          ? task.dueDate  : '',
      tags:      validateTags(Array.isArray(task.tags) ? task.tags : []).tags || [],
      subtasks:  Array.isArray(task.subtasks) ? task.subtasks.map(sanitizeSubtask).filter(Boolean) : [],
      createdAt: typeof task.createdAt === 'number'        ? task.createdAt : Date.now(),
    };
  };

  /**
   * Validate and sanitize a subtask object
   * @param {*} sub
   * @returns {object|null}
   */
  const sanitizeSubtask = (sub) => {
    if (!sub || typeof sub !== 'object') return null;
    const titleCheck = validateTitle(sub.title);
    if (!titleCheck.valid) return null;
    return {
      id:        typeof sub.id === 'string' && sub.id ? sub.id : Helpers.uid('sub'),
      title:     sub.title.trim(),
      completed: Boolean(sub.completed),
    };
  };

  /**
   * Validate an entire tasks array from storage
   * Filters out corrupt entries, returns clean array
   * @param {*} raw
   * @returns {object[]}
   */
  const sanitizeTaskList = (raw) => {
    if (!Array.isArray(raw)) return [];
    return raw.map(sanitizeTask).filter(Boolean);
  };

  return Object.freeze({ validateTitle, validateTags, parseTags, sanitizeTask, sanitizeSubtask, sanitizeTaskList });
})();
