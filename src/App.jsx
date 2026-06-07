import React, { useState, useCallback, useEffect, useRef } from "react";
import { Plus, Bell, BellOff, Trash2, Volume2, VolumeX } from "lucide-react";
import { useTasks } from "./hooks/useTasks";
import { loadSettings, saveSettings } from "./utils/storage";
import { getStats } from "./utils/taskHelpers";
import { requestNotificationPermission, playAlertSound } from "./utils/notifications";
import TaskForm from "./components/TaskForm";
import TaskCard from "./components/TaskCard";
import StatsBar from "./components/StatsBar";
import FilterBar from "./components/FilterBar";
import EmptyState from "./components/EmptyState";
import NotificationBanner from "./components/NotificationBanner";
import ToastContainer from "./components/ToastContainer";
import Confetti from "./components/Confetti";
import MotivationBar from "./components/MotivationBar";

export default function App() {
  const [settings, setSettings] = useState(() => loadSettings());
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [showNotifBanner, setShowNotifBanner] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [confetti, setConfetti] = useState(false);
  const [streak] = useState(() => {
    try { return parseInt(localStorage.getItem("taskly_streak") || "0", 10); }
    catch { return 0; }
  });
  const prevCompleted = useRef(0);

  // Toast callback passed into useTasks → notifications
  const handleToast = useCallback((toast) => {
    setToasts((prev) => [toast, ...prev].slice(0, 5));
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const {
    tasks,
    filteredTasks,
    searchQuery,
    setSearchQuery,
    addTask,
    updateTask,
    deleteTask,
    toggleComplete,
    clearCompleted,
  } = useTasks(settings.sortBy, settings.notificationsEnabled, handleToast);

  // Confetti when ALL tasks become completed
  const stats = getStats(tasks);
  useEffect(() => {
    if (
      tasks.length > 0 &&
      stats.completed === tasks.length &&
      prevCompleted.current < tasks.length
    ) {
      setConfetti(true);
      if (settings.soundEnabled) playAlertSound("warning");
      setTimeout(() => setConfetti(false), 3500);
    }
    prevCompleted.current = stats.completed;
  }, [stats.completed, tasks.length, settings.soundEnabled]);

  // Notification permission banner
  useEffect(() => {
    if (!("Notification" in window)) return;
    if (Notification.permission === "default") setShowNotifBanner(true);
  }, []);

  const updateSettings = useCallback((updates) => {
    setSettings((prev) => {
      const next = { ...prev, ...updates };
      saveSettings(next);
      return next;
    });
  }, []);

  const handleFormSubmit = (fields) => {
    if (editingTask) {
      updateTask(editingTask.id, fields);
      setEditingTask(null);
    } else {
      addTask(fields);
    }
  };

  const handleEdit = (task) => { setEditingTask(task); setFormOpen(true); };
  const handleFormClose = () => { setFormOpen(false); setEditingTask(null); };

  const handleEnableNotifications = async () => {
    const perm = await requestNotificationPermission();
    setShowNotifBanner(false);
    updateSettings({ notificationsEnabled: perm === "granted" });
  };

  const hasCompleted = tasks.some((t) => t.completed);
  const pendingTasks = filteredTasks.filter((t) => !t.completed);
  const completedTasks = filteredTasks.filter((t) => t.completed);
  const completedToday = tasks.filter((t) => {
    if (!t.completedAt) return false;
    const d = new Date(t.completedAt);
    const now = new Date();
    return d.toDateString() === now.toDateString();
  }).length;

  return (
    <div className="min-h-screen bg-cream font-body">
      {/* Background gradient blob */}
      <div
        className="fixed top-0 right-0 w-96 h-96 opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle at 70% 30%, #1a1a2e 0%, transparent 60%)" }}
      />

      {/* Confetti burst */}
      <Confetti active={confetti} />

      <div className="max-w-xl mx-auto px-4 py-8 space-y-5 relative">

        {/* ── Header ── */}
        <header className="flex items-end justify-between">
          <div>
            <h1 className="font-display font-black text-4xl text-ink leading-none tracking-tight">
              Taskly
            </h1>
            <p className="text-ink/50 text-sm font-body mt-1">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long", month: "long", day: "numeric",
              })}
            </p>
          </div>

          <div className="flex items-center gap-2 pb-1">
            {/* Sound toggle */}
            <button
              onClick={() => updateSettings({ soundEnabled: !settings.soundEnabled })}
              className={`p-2 rounded-lg transition-all ${
                settings.soundEnabled ? "bg-ink text-cream" : "bg-ink/10 text-ink/40"
              }`}
              title={settings.soundEnabled ? "Mute sound alerts" : "Enable sound alerts"}
            >
              {settings.soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>

            {/* Notification toggle */}
            <button
              onClick={() => updateSettings({ notificationsEnabled: !settings.notificationsEnabled })}
              className={`p-2 rounded-lg transition-all ${
                settings.notificationsEnabled ? "bg-ink text-cream" : "bg-ink/10 text-ink/40"
              }`}
              title={settings.notificationsEnabled ? "Disable notifications" : "Enable notifications"}
            >
              {settings.notificationsEnabled ? <Bell size={16} /> : <BellOff size={16} />}
            </button>

            {/* New task */}
            <button
              onClick={() => setFormOpen(true)}
              className="btn-primary flex items-center gap-2"
            >
              <Plus size={16} />
              New Task
            </button>
          </div>
        </header>

        {/* ── Motivation bar ── */}
        <MotivationBar streak={streak} completedToday={completedToday} />

        {/* ── Notification permission banner ── */}
        {showNotifBanner && (
          <NotificationBanner
            onRequest={handleEnableNotifications}
            onDismiss={() => setShowNotifBanner(false)}
          />
        )}

        {/* ── Stats ── */}
        {tasks.length > 0 && <StatsBar stats={stats} />}

        {/* ── All done banner ── */}
        {tasks.length > 0 && stats.pending === 0 && stats.total > 0 && (
          <div className="bg-accent-green/10 border border-accent-green/30 rounded-xl px-4 py-3 text-center animate-fade-in">
            <p className="text-accent-green font-display font-bold text-lg">🎉 All tasks done!</p>
            <p className="text-accent-green/70 text-xs font-body mt-0.5">
              Amazing work. Take a break — you earned it.
            </p>
          </div>
        )}

        {/* ── Overdue alert banner ── */}
        {stats.overdue > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-center gap-3 animate-fade-in">
            <span className="text-xl">🚨</span>
            <div>
              <p className="text-red-700 font-body font-semibold text-sm">
                {stats.overdue} overdue task{stats.overdue > 1 ? "s" : ""}
              </p>
              <p className="text-red-500 text-xs font-body">These tasks have passed their deadline.</p>
            </div>
          </div>
        )}

        {/* ── Filters ── */}
        {tasks.length > 0 && (
          <FilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortBy={settings.sortBy}
            onSortChange={(v) => updateSettings({ sortBy: v })}
          />
        )}

        {/* ── Task lists ── */}
        {tasks.length === 0 ? (
          <EmptyState hasQuery={false} />
        ) : filteredTasks.length === 0 ? (
          <EmptyState hasQuery={!!searchQuery} />
        ) : (
          <div className="space-y-6">
            {pendingTasks.length > 0 && (
              <section>
                <h2 className="text-xs font-mono font-medium text-ink/40 uppercase tracking-widest mb-3">
                  Pending · {pendingTasks.length}
                </h2>
                <div className="space-y-2">
                  {pendingTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onToggle={toggleComplete}
                      onEdit={handleEdit}
                      onDelete={deleteTask}
                      soundEnabled={settings.soundEnabled}
                    />
                  ))}
                </div>
              </section>
            )}

            {completedTasks.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-xs font-mono font-medium text-ink/40 uppercase tracking-widest">
                    Completed · {completedTasks.length}
                  </h2>
                  {hasCompleted && (
                    <button
                      onClick={clearCompleted}
                      className="flex items-center gap-1.5 text-xs text-ink/40 hover:text-accent-red transition-colors font-body"
                    >
                      <Trash2 size={12} />
                      Clear all
                    </button>
                  )}
                </div>
                <div className="space-y-2">
                  {completedTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onToggle={toggleComplete}
                      onEdit={handleEdit}
                      onDelete={deleteTask}
                      soundEnabled={settings.soundEnabled}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {tasks.length > 0 && (
          <footer className="text-center text-xs text-ink/30 font-mono pt-2">
            {stats.total} task{stats.total !== 1 ? "s" : ""} · All data saved locally
            {settings.notificationsEnabled && " · Reminders on"}
            {settings.soundEnabled && " · Sound on"}
          </footer>
        )}
      </div>

      {/* ── Toast notifications ── */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {/* ── Task Form Modal ── */}
      <TaskForm
        isOpen={formOpen}
        onClose={handleFormClose}
        onSubmit={handleFormSubmit}
        initialData={editingTask}
      />
    </div>
  );
}
