import type { Filter, Task } from '../types';

/**
 * Pure, immutable update helpers.
 * Each function returns a NEW array (and new objects for changed tasks);
 * the input array is never mutated. This keeps React state updates
 * predictable and makes the logic easy to unit-test without rendering.
 */

function makeId(): string {
  // crypto.randomUUID is available in modern browsers on https/localhost.
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function createTask(title: string): Task {
  return { id: makeId(), title: title.trim(), done: false, createdAt: Date.now() };
}

export function addTask(tasks: Task[], title: string): Task[] {
  const trimmed = title.trim();
  if (!trimmed) return tasks; // ignore empty / whitespace-only titles
  return [createTask(trimmed), ...tasks];
}

export function toggleTask(tasks: Task[], id: string): Task[] {
  return tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
}

export function deleteTask(tasks: Task[], id: string): Task[] {
  return tasks.filter((t) => t.id !== id);
}

export function renameTask(tasks: Task[], id: string, title: string): Task[] {
  const trimmed = title.trim();
  if (!trimmed) return tasks; // an empty rename is treated as "cancel"
  return tasks.map((t) => (t.id === id ? { ...t, title: trimmed } : t));
}

export function filterTasks(tasks: Task[], filter: Filter): Task[] {
  switch (filter) {
    case 'active':
      return tasks.filter((t) => !t.done);
    case 'done':
      return tasks.filter((t) => t.done);
    case 'all':
    default:
      return tasks;
  }
}

export function countOpen(tasks: Task[]): number {
  return tasks.reduce((n, t) => (t.done ? n : n + 1), 0);
}

/** Runtime guard for data coming back from localStorage (it may be stale or hand-edited). */
export function isTaskArray(value: unknown): value is Task[] {
  return (
    Array.isArray(value) &&
    value.every(
      (t) =>
        typeof t === 'object' &&
        t !== null &&
        typeof (t as Task).id === 'string' &&
        typeof (t as Task).title === 'string' &&
        typeof (t as Task).done === 'boolean' &&
        typeof (t as Task).createdAt === 'number',
    )
  );
}
