import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { Task } from '../types';

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onRename: (id: string, title: string) => void;
}

export function TaskCard({ task, onToggle, onDelete, onRename }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus and select the text when entering edit mode.
  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  // A ref (not state) so the guard is updated synchronously: Enter/Escape
  // close the editor, and the browser may then fire a blur on the same input.
  // Without this, Escape → blur would save the draft we meant to discard.
  const finishedRef = useRef(false);

  function startEditing() {
    finishedRef.current = false;
    setDraft(task.title);
    setIsEditing(true);
  }

  function commit() {
    if (finishedRef.current) return;
    finishedRef.current = true;
    const trimmed = draft.trim();
    if (trimmed && trimmed !== task.title) {
      onRename(task.id, trimmed);
    }
    setIsEditing(false); // empty title → revert to the old one
  }

  function cancel() {
    finishedRef.current = true;
    setDraft(task.title);
    setIsEditing(false);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') commit();
    if (e.key === 'Escape') cancel();
  }

  const checkboxId = `task-${task.id}`;

  return (
    <li className={`task-card${task.done ? ' is-done' : ''}`}>
      <input
        id={checkboxId}
        className="task-card__check"
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark "${task.title}" as ${task.done ? 'not done' : 'done'}`}
      />

      {isEditing ? (
        <input
          ref={inputRef}
          className="task-card__edit"
          type="text"
          value={draft}
          maxLength={200}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={commit}
          aria-label="Edit task title"
        />
      ) : (
        <span
          className="task-card__title"
          onDoubleClick={startEditing}
          title="Double-click to edit"
        >
          {task.title}
        </span>
      )}

      <div className="task-card__actions">
        {!isEditing && (
          <button
            type="button"
            className="btn btn--ghost"
            onClick={startEditing}
            aria-label={`Edit "${task.title}"`}
          >
            Edit
          </button>
        )}
        <button
          type="button"
          className="btn btn--danger"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete "${task.title}"`}
        >
          Delete
        </button>
      </div>
    </li>
  );
}
