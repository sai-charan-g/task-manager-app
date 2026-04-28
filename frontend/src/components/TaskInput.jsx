import { useState } from 'react';

export default function TaskInput({ onAdd, disabled }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [adding, setAdding] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmed = value.trim();

    if (!trimmed) {
      setError('Please enter a task title.');
      return;
    }

    setError('');
    setAdding(true);

    try {
      await onAdd(trimmed);
      setValue('');
    } catch (err) {
      setError(err.message);
    } finally {
      setAdding(false);
    }
  }

  return (
    <form className="input-card" onSubmit={handleSubmit} aria-label="Add a new task">
      <div className="input-copy">
        <label className="input-label" htmlFor="task-input">Add a task</label>
        <p className="input-hint">Keep it short and specific so it is easy to act on later.</p>
      </div>

      <div className="input-row">
        <input
          id="task-input"
          className="task-input"
          type="text"
          placeholder="What needs to be done?"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            setError('');
          }}
          disabled={disabled || adding}
          aria-label="New task title"
          autoComplete="off"
          maxLength={200}
        />
        <button
          id="add-task-btn"
          className="btn-add"
          type="submit"
          disabled={disabled || adding || !value.trim()}
          aria-label="Add task"
        >
          {adding ? 'Adding...' : 'Add task'}
        </button>
      </div>

      {error && <p className="input-error" role="alert">{error}</p>}
    </form>
  );
}
