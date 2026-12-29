import { useState, type FormEvent } from 'react';

interface AddTaskFormProps {
  onAdd: (title: string) => void;
}

export function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [title, setTitle] = useState('');
  const canSubmit = title.trim().length > 0;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!canSubmit) return;
    onAdd(title);
    setTitle('');
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <label htmlFor="new-task" className="visually-hidden">
        New task
      </label>
      <input
        id="new-task"
        className="add-form__input"
        type="text"
        placeholder="What needs to be done?"
        value={title}
        maxLength={200}
        autoComplete="off"
        onChange={(e) => setTitle(e.target.value)}
      />
      <button className="btn btn--primary" type="submit" disabled={!canSubmit}>
        Add
      </button>
    </form>
  );
}
