import TaskItem from './TaskItem.jsx';

export default function TaskList({ tasks, loading, error, onToggle, onDelete }) {
  if (loading) {
    return (
      <div className="status-msg" role="status" aria-live="polite">
        <div className="spinner" aria-hidden="true" />
        Loading tasks…
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-msg" role="alert">
        ⚠ {error}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">✦</div>
        <p className="empty-title">All clear!</p>
        <p className="empty-desc">Add your first task above to get started.</p>
      </div>
    );
  }

  return (
    <>
      <p className="task-section-title">
        {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
      </p>
      <ul className="task-list" aria-label="Task list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </>
  );
}
