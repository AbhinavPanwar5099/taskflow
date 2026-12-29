import type { Filter } from '../types';

interface EmptyStateProps {
  filter: Filter;
  hasAnyTasks: boolean;
}

export function EmptyState({ filter, hasAnyTasks }: EmptyStateProps) {
  let message: string;
  if (!hasAnyTasks) {
    message = 'No tasks yet. Add your first one above.';
  } else if (filter === 'active') {
    message = 'Nothing left to do. Nice work!';
  } else if (filter === 'done') {
    message = 'No completed tasks yet.';
  } else {
    message = 'No tasks to show.';
  }

  return (
    <div className="empty-state" role="status">
      <p>{message}</p>
    </div>
  );
}
