import { describe, expect, it } from 'vitest';
import {
  addTask,
  countOpen,
  deleteTask,
  filterTasks,
  isTaskArray,
  renameTask,
  toggleTask,
} from './tasks';
import type { Task } from '../types';

const sample: Task[] = [
  { id: 'a', title: 'Write README', done: false, createdAt: 1 },
  { id: 'b', title: 'Push to GitHub', done: true, createdAt: 2 },
  { id: 'c', title: 'Take screenshots', done: false, createdAt: 3 },
];

describe('addTask', () => {
  it('prepends a trimmed, not-done task', () => {
    const next = addTask(sample, '  New task  ');
    expect(next).toHaveLength(4);
    expect(next[0]).toMatchObject({ title: 'New task', done: false });
  });

  it('ignores empty or whitespace-only titles', () => {
    expect(addTask(sample, '   ')).toBe(sample);
  });

  it('does not mutate the original array', () => {
    const copy = structuredClone(sample);
    addTask(sample, 'x');
    expect(sample).toEqual(copy);
  });
});

describe('toggleTask', () => {
  it('flips only the matching task and returns new objects for it', () => {
    const next = toggleTask(sample, 'a');
    expect(next[0].done).toBe(true);
    expect(next[0]).not.toBe(sample[0]); // new object
    expect(next[1]).toBe(sample[1]); // untouched objects are reused
    expect(sample[0].done).toBe(false); // original unchanged
  });
});

describe('deleteTask', () => {
  it('removes the matching task', () => {
    expect(deleteTask(sample, 'b').map((t) => t.id)).toEqual(['a', 'c']);
  });
});

describe('renameTask', () => {
  it('renames and trims', () => {
    expect(renameTask(sample, 'c', '  Take 2 screenshots ')[2].title).toBe('Take 2 screenshots');
  });

  it('treats an empty title as a no-op', () => {
    expect(renameTask(sample, 'c', '  ')).toBe(sample);
  });
});

describe('filterTasks / countOpen', () => {
  it('filters by status', () => {
    expect(filterTasks(sample, 'all')).toHaveLength(3);
    expect(filterTasks(sample, 'active').map((t) => t.id)).toEqual(['a', 'c']);
    expect(filterTasks(sample, 'done').map((t) => t.id)).toEqual(['b']);
  });

  it('counts open tasks', () => {
    expect(countOpen(sample)).toBe(2);
    expect(countOpen([])).toBe(0);
  });
});

describe('isTaskArray', () => {
  it('accepts valid data and rejects malformed data', () => {
    expect(isTaskArray(sample)).toBe(true);
    expect(isTaskArray([])).toBe(true);
    expect(isTaskArray({})).toBe(false);
    expect(isTaskArray([{ id: 1, title: 'x' }])).toBe(false);
  });
});
