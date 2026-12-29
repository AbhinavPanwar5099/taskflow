import { useState } from 'react';
import { Header } from './components/Header';
import { TaskBoard } from './components/TaskBoard';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  addTask,
  countOpen,
  deleteTask,
  isTaskArray,
  renameTask,
  toggleTask,
} from './lib/tasks';
import type { Filter, Task } from './types';

const STORAGE_KEY = 'taskflow:tasks';
const EMPTY: Task[] = [];

export default function App() {
  // Single source of truth for tasks, persisted to localStorage.
  const [tasks, setTasks] = useLocalStorage<Task[]>(STORAGE_KEY, EMPTY, isTaskArray);
  // The filter is UI-only state, so plain useState is enough.
  const [filter, setFilter] = useState<Filter>('all');

  const openCount = countOpen(tasks);

  // Functional updates (prev => next) so each change is based on the latest state.
  const handleAdd = (title: string) => setTasks((prev) => addTask(prev, title));
  const handleToggle = (id: string) => setTasks((prev) => toggleTask(prev, id));
  const handleDelete = (id: string) => setTasks((prev) => deleteTask(prev, id));
  const handleRename = (id: string, title: string) =>
    setTasks((prev) => renameTask(prev, id, title));

  return (
    <div className="app">
      <Header openCount={openCount} totalCount={tasks.length} />
      <TaskBoard
        tasks={tasks}
        filter={filter}
        openCount={openCount}
        onFilterChange={setFilter}
        onAdd={handleAdd}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onRename={handleRename}
      />
    </div>
  );
}
