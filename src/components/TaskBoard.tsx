import type { Filter, Task } from '../types';
import { filterTasks } from '../lib/tasks';
import { AddTaskForm } from './AddTaskForm';
import { EmptyState } from './EmptyState';
import { FilterBar } from './FilterBar';
import { TaskList } from './TaskList';

interface TaskBoardProps {
  tasks: Task[];
  filter: Filter;
  openCount: number;
  onFilterChange: (filter: Filter) => void;
  onAdd: (title: string) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onRename: (id: string, title: string) => void;
}

export function TaskBoard({
  tasks,
  filter,
  openCount,
  onFilterChange,
  onAdd,
  onToggle,
  onDelete,
  onRename,
}: TaskBoardProps) {
  // Derived data: computed from state on each render, never stored separately.
  const visible = filterTasks(tasks, filter);

  return (
    <main className="board">
      <AddTaskForm onAdd={onAdd} />
      <FilterBar current={filter} onChange={onFilterChange} openCount={openCount} />
      {visible.length === 0 ? (
        <EmptyState filter={filter} hasAnyTasks={tasks.length > 0} />
      ) : (
        <TaskList tasks={visible} onToggle={onToggle} onDelete={onDelete} onRename={onRename} />
      )}
    </main>
  );
}
