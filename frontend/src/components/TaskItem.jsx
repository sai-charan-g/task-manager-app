import { useState } from 'react';

function formatTime(iso) {
  const date = new Date(iso);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function TaskItem({ task, onToggle, onDelete }) {
  const [deleting, setDeleting] = useState(false);
  const [toggling, setToggling] = useState(false);

  async function handleDelete() {
    setDeleting(true);
    try {
      await onDelete(task.id);
    } catch {
      setDeleting(false);
    }
  }

  async function handleToggle() {
    setToggling(true);
    try {
      await onToggle(task.id);
    } finally {
      setToggling(false);
    }
  }

  return (
    <li
      className={`task-item${task.completed ? ' completed' : ''}`}
      aria-label={`Task: ${task.title}${task.completed ? ' (completed)' : ''}`}
    >
      <button
        className="task-checkbox"
        onClick={handleToggle}
        disabled={toggling || deleting}
        aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
        title={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
      >
        <span className="task-checkbox-mark" aria-hidden="true">
          {task.completed ? '✓' : ''}
        </span>
      </button>

      <div className="task-content">
        <span className="task-text">{task.title}</span>
        <span className="task-time">Created at {formatTime(task.createdAt)}</span>
      </div>

      <button
        className="btn-delete"
        onClick={handleDelete}
        disabled={deleting}
        aria-label={`Delete task: ${task.title}`}
        title="Delete task"
      >
        {deleting ? '...' : 'Delete'}
      </button>
    </li>
  );
}
