import { useState, useEffect, useRef, useCallback } from "react";
import { loadTasks, saveTasks } from "../utils/storage";
import { createTask, sortTasks, filterTasks } from "../utils/taskHelpers";
import { scheduleNotification, cancelNotification } from "../utils/notifications";

export function useTasks(sortBy, notificationsEnabled, onToast) {
  const [tasks, setTasks] = useState(() => loadTasks());
  const [searchQuery, setSearchQuery] = useState("");
  const notificationTimers = useRef(new Map());

  // Persist whenever tasks change
  useEffect(() => { saveTasks(tasks); }, [tasks]);

  // Schedule / re-schedule notifications whenever tasks or settings change
  useEffect(() => {
    if (!notificationsEnabled) return;
    tasks.forEach((task) => {
      if (!task.completed) {
        scheduleNotification(task, notificationTimers.current, onToast);
      }
    });
  }, [tasks, notificationsEnabled, onToast]);

  // Cleanup all timers on unmount
  useEffect(() => {
    const timers = notificationTimers.current;
    return () => timers.forEach((ids) => ids.forEach(clearTimeout));
  }, []);

  const addTask = useCallback((fields) => {
    const task = createTask(fields);
    setTasks((prev) => [task, ...prev]);
    return task;
  }, []);

  const updateTask = useCallback((id, updates) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  }, []);

  const deleteTask = useCallback((id) => {
    cancelNotification(id, notificationTimers.current);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toggleComplete = useCallback((id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed, completedAt: !t.completed ? new Date().toISOString() : null }
          : t
      )
    );
    cancelNotification(id, notificationTimers.current);
  }, []);

  const clearCompleted = useCallback(() => {
    setTasks((prev) => {
      prev.filter((t) => t.completed).forEach((t) =>
        cancelNotification(t.id, notificationTimers.current)
      );
      return prev.filter((t) => !t.completed);
    });
  }, []);

  const filteredAndSorted = sortTasks(filterTasks(tasks, searchQuery), sortBy);

  return {
    tasks,
    filteredTasks: filteredAndSorted,
    searchQuery,
    setSearchQuery,
    addTask,
    updateTask,
    deleteTask,
    toggleComplete,
    clearCompleted,
  };
}
