# Taskly — To-Do List with Reminders

A clean, production-grade to-do list app built with **React**, **Tailwind CSS**, and the **Web Notifications API**. Designed as a beginner-friendly open-source project for learning CRUD, local storage, and browser notifications.

---

## ✨ Features

- **Add, Edit, Delete** tasks with title, description, deadline, and priority
- **Mark tasks as complete** with a satisfying animated checkbox
- **Priority-based sorting** — High / Medium / Low with colour-coded badges
- **Deadline tracking** — "Today", "Tomorrow", "Overdue" labels
- **Browser notifications** — 30-minute reminders before each deadline
- **Search** tasks by title, description, or priority
- **Sort** by priority, deadline, date created, or alphabetically
- **Progress bar** showing completion percentage at a glance
- **Persistent storage** via `localStorage` — data survives page refreshes
- **Clear completed** tasks in one click
- Fully **keyboard accessible** (Escape to close modals, etc.)

---

## 🗂 Project Structure

```
todo-app/
├── public/
│   └── index.html              # HTML shell with Google Fonts
├── src/
│   ├── components/
│   │   ├── TaskForm.jsx         # Add / edit modal form
│   │   ├── TaskCard.jsx         # Individual task card
│   │   ├── StatsBar.jsx         # Progress bar + counters
│   │   ├── FilterBar.jsx        # Search input + sort dropdown
│   │   ├── EmptyState.jsx       # Empty / no-results illustration
│   │   └── NotificationBanner.jsx  # One-time permission prompt
│   ├── hooks/
│   │   └── useTasks.js          # Custom hook — all CRUD + persistence
│   ├── utils/
│   │   ├── storage.js           # localStorage read/write helpers
│   │   ├── notifications.js     # Notification API helpers + scheduling
│   │   └── taskHelpers.js       # Task factory, sort, filter, format
│   ├── App.jsx                  # Root component + layout
│   ├── index.js                 # React entry point
│   └── index.css                # Tailwind directives + global styles
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9+ (comes with Node)

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/your-username/taskly.git
cd taskly

# 2. Install dependencies
npm install

# 3. Start the development server
npm start : run this in the terminal to run the project
```

The app opens at **http://localhost:3000** automatically.

### Build for Production

```bash
npm run build
```

The optimised bundle is output to `/build`.

---

## 🧠 Learning Path

This project is designed to teach core React concepts step by step:

| Concept | Where to find it |
|---|---|
| **useState** | `App.jsx`, `TaskCard.jsx`, `TaskForm.jsx` |
| **useEffect** | `useTasks.js` (persistence + notifications) |
| **useRef** | `useTasks.js` (timer map), `TaskForm.jsx` (focus) |
| **useCallback** | `useTasks.js`, `App.jsx` |
| **Custom hooks** | `src/hooks/useTasks.js` |
| **CRUD operations** | `useTasks.js` — `addTask`, `updateTask`, `deleteTask`, `toggleComplete` |
| **localStorage** | `src/utils/storage.js` |
| **Notification API** | `src/utils/notifications.js` |
| **Controlled forms** | `TaskForm.jsx` |
| **Lifting state up** | `App.jsx` owns state, passes down via props |
| **Derived state** | `getStats()`, `filterTasks()`, `sortTasks()` |
| **Prop drilling vs hooks** | Compare `useTasks` vs direct prop passing |

---

## 🤝 Contributing

This project is open-source and beginner-friendly. Here are some ideas for contributors:

### Good First Issues
- [ ] **Color-coded priority levels** — give each card a subtle left-border tint
- [ ] **Sub-tasks** — add a nested checklist inside each task
- [ ] **Recurring reminders** — add a "repeat" field (daily / weekly)
- [ ] **Dark mode** — toggle between cream and dark ink themes
- [ ] **Drag-to-reorder** — allow manual task ordering via drag and drop
- [ ] **Categories / tags** — group tasks under custom labels
- [ ] **Due-today view** — filter to show only tasks due today
- [ ] **Export to CSV** — let users download their task list
- [ ] **Confetti on 100%** — celebrate when all tasks are done
- [ ] **Undo delete** — a 5-second toast with an undo action

### How to Contribute

1. Fork the repository
2. Create a branch: `git checkout -b feature/your-feature-name`
3. Make your changes and write clean, commented code
4. Test thoroughly in Chrome and Firefox
5. Open a Pull Request describing what you've added

---

## 🛠 Tech Stack

| Tool | Purpose |
|---|---|
| [React 18](https://react.dev/) | UI framework |
| [Tailwind CSS 3](https://tailwindcss.com/) | Utility-first styling |
| [Lucide React](https://lucide.dev/) | Icon set |
| [date-fns](https://date-fns.org/) | Date formatting & comparison |
| [Web Notifications API](https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API) | Browser push reminders |
| localStorage | Client-side data persistence |

---

## 📄 License

MIT — free to use, modify, and distribute.
