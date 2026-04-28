import { useEffect } from 'react';
import { useTasks } from './useTasks.js';
import TaskInput from './components/TaskInput.jsx';
import TaskList from './components/TaskList.jsx';

export default function App() {
  const { tasks, loading, error, fetchTasks, addTask, toggleTask, deleteTask } = useTasks();

  useEffect(() => {
    fetchTasks();
  }, []);

  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;

  return (
    <div className="app-wrapper">
      <div className="app-container">
        <header className="app-header">
          <div className="app-eyebrow">Daily planning</div>
          <div className="app-hero">
            <div className="app-logo">
              <div className="logo-icon" aria-hidden="true">TF</div>
              <h1 className="app-title">TaskFlow</h1>
            </div>
            <p className="app-subtitle">
              Keep your day organized with a simple list that stays easy to scan.
            </p>
          </div>
        </header>

        <div className="stats-bar" role="region" aria-label="Task statistics">
          <div className="stat-chip">
            <span className="stat-value accent">{total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-chip">
            <span className="stat-value">{pending}</span>
            <span className="stat-label">Pending</span>
          </div>
          <div className="stat-chip">
            <span className="stat-value success">{completed}</span>
            <span className="stat-label">Done</span>
          </div>
        </div>

        <TaskInput onAdd={addTask} disabled={loading} />

        <main className="task-panel">
          <div className="task-panel-header">
            <div>
              <p className="task-panel-eyebrow">Tasks</p>
              <h2 className="task-panel-title">Today&apos;s list</h2>
            </div>
            <p className="task-panel-summary">
              {pending === 0 && total > 0
                ? 'Everything is done.'
                : `${pending} ${pending === 1 ? 'item' : 'items'} left to finish`}
            </p>
          </div>

          <TaskList
            tasks={tasks}
            loading={loading}
            error={error}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        </main>
      </div>
    </div>
  );
}
