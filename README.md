# Frontend - Task Manager UI

## ⚙️ Setup

```bash
npm install
```

Create `.env`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

Run app:

```bash
npm run dev
```

---

## 🌐 Pages

### Dashboard

* Create Task (modal)
* View all tasks
* Update task status
* Activity feed (real-time)

### Stats

* Total tasks
* Tasks by status
* Most common tag

---

## 🧩 Components

* `TaskList` → list of tasks
* `TaskItem` → single task row
* `TaskModal` → create task form
* `ActivityFeed` → real-time activity

---

## ⚡ Features

* Task creation
* Task listing
* Status update
* Real-time updates using WebSocket
* Activity tracking
* Stats visualization

---

## 📡 WebSocket (Client)

Listens to:

* `taskCreated`
* `taskUpdated`
* `activityCreated`

---

## 🧠 Notes

* Uses Vite + React + Tailwind CSS
* Uses Socket.IO client for real-time updates
* UI updates instantly without refresh
