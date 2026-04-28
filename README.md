# TaskFlow — Mini Task Manager

A full-stack task manager built with **React** (Vite) on the frontend and **Node.js + Express** on the backend. Supports adding, viewing, deleting, and toggling tasks via a REST API.

---

## 🚀 Live Links

| Service  | URL |
|----------|-----|
| Frontend | _Deploy to Vercel — link here after deployment_ |
| Backend  | _Deploy to Render — link here after deployment_ |

---

## ✨ Features

- Add tasks via an input field
- View all tasks fetched from the API on page load
- Delete individual tasks
- **Bonus:** Toggle tasks as complete / incomplete
- Clean, intentional dark-mode UI with micro-animations
- Stats bar showing total / pending / done counts

---

## 📁 Folder Structure

```
task-manager/
├── backend/                  # Node.js + Express REST API
│   ├── server.js             # Main server — all routes + in-memory storage
│   ├── package.json
│   └── .gitignore
│
├── frontend/                 # React (Vite) SPA
│   ├── index.html            # HTML entry point
│   ├── vite.config.js        # Vite config with dev proxy
│   ├── vercel.json           # Vercel SPA rewrite rules
│   ├── package.json
│   └── src/
│       ├── main.jsx          # ReactDOM render root
│       ├── App.jsx           # Root component (stats bar + layout)
│       ├── useTasks.js       # Custom hook — all API calls live here
│       ├── index.css         # Design system & global styles
│       └── components/
│           ├── TaskInput.jsx # Input field + Add button
│           ├── TaskList.jsx  # List wrapper (handles loading/error/empty)
│           └── TaskItem.jsx  # Individual task row (toggle + delete)
│
└── README.md
```

---

## 🛠 Running Locally

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/task-manager.git
cd task-manager
```

### 2. Start the Backend

```bash
cd backend
npm install
npm run dev       # starts on http://localhost:3001
```

### 3. Start the Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev       # starts on http://localhost:5173
```

The Vite dev server proxies `/tasks` requests to `localhost:3001`, so no extra config is needed locally.

### 4. Open the App

Visit [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🌐 Deployment

### Backend → Render

1. Push the repo to GitHub.
2. Create a new **Web Service** on [Render](https://render.com).
3. Set **Root Directory** to `backend`.
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Copy the Render URL (e.g. `https://task-manager-api.onrender.com`).

### Frontend → Vercel

1. Create a new project on [Vercel](https://vercel.com), import the repo.
2. Set **Root Directory** to `frontend`.
3. Add an environment variable:
   - `VITE_API_URL` = `https://your-render-url.onrender.com`
4. Deploy — Vercel handles the Vite build automatically.

---

## 🔌 API Reference

All endpoints are on the Express server (default port `3001`):

| Method | Endpoint              | Description              |
|--------|-----------------------|--------------------------|
| GET    | `/tasks`              | Return all tasks          |
| POST   | `/tasks`              | Create a task `{ title }` |
| PATCH  | `/tasks/:id/toggle`   | Toggle completed state     |
| DELETE | `/tasks/:id`          | Delete a task by ID       |

**Task object shape:**
```json
{
  "id": 1,
  "title": "Buy groceries",
  "completed": false,
  "createdAt": "2026-04-27T13:00:00.000Z"
}
```

---

## 💡 Decisions & Assumptions

- **In-memory storage**: Tasks are stored in a plain JS array on the server. Restarting the server resets tasks — this is intentional per the spec.
- **`useTasks` hook**: All fetch logic is isolated in a single custom hook to keep components clean and the data flow obvious.
- **Vite dev proxy**: `/tasks` is proxied to the backend in development so the same relative paths work in both dev and production (where `VITE_API_URL` is set).
- **Bonus toggle**: The PATCH `/tasks/:id/toggle` endpoint is included since it demonstrates the same full-stack integration pattern as the required endpoints.
- **No routing library**: The app is a straightforward single view, so react-router was intentionally omitted.
- **IDs are auto-incremented integers**: Simple and collision-free for a single-server, in-memory scenario.
