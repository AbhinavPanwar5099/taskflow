import type { Task } from '../types';
import { TaskCard } from './TaskCard';

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onRename: (id: string, title: string) => void;
}

export function TaskList({ tasks, onToggle, onDelete, onRename }: TaskListProps) {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        // A stable id as the key (not the array index) keeps edit state
        // attached to the right card when tasks are added, deleted or filtered.
        <TaskCard
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onRename={onRename}
        />
      ))}
    </ul>
  );
}
