import { format, isToday, isTomorrow, isPast, parseISO } from "date-fns";

export const PRIORITY_LEVELS = {
  high: { label: "High", color: "bg-red-100 text-red-700 border-red-200", dot: "bg-accent-red", order: 1 },
  medium: { label: "Medium", color: "bg-amber-100 text-amber-700 border-amber-200", dot: "bg-accent-amber", order: 2 },
  low: { label: "Low", color: "bg-green-100 text-green-700 border-green-200", dot: "bg-accent-green", order: 3 },
};

/**
 * Create a new task object.
 */
export function createTask({ title, description = "", deadline = "", priority = "medium" }) {
  return {
    id: crypto.randomUUID(),
    title: title.trim(),
    description: description.trim(),
    deadline,
    priority,
    completed: false,
    createdAt: new Date().toISOString(),
    completedAt: null,
  };
}

/**
 * Sort tasks by the chosen strategy.
 * @param {Array} tasks
 * @param {"priority"|"deadline"|"created"|"alpha"} sortBy
 * @returns {Array}
 */
export function sortTasks(tasks, sortBy) {
  const clone = [...tasks];
  switch (sortBy) {
    case "priority":
      return clone.sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        return PRIORITY_LEVELS[a.priority].order - PRIORITY_LEVELS[b.priority].order;
      });
    case "deadline":
      return clone.sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        if (!a.deadline) return 1;
        if (!b.deadline) return -1;
        return new Date(a.deadline) - new Date(b.deadline);
      });
    case "created":
      return clone.sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        return new Date(b.createdAt) - new Date(a.createdAt);
      });
    case "alpha":
      return clone.sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        return a.title.localeCompare(b.title);
      });
    default:
      return clone;
  }
}

/**
 * Format a deadline date for display.
 */
export function formatDeadline(dateStr) {
  if (!dateStr) return null;
  try {
    const date = parseISO(dateStr);
    if (isToday(date)) return { label: "Today", urgent: true };
    if (isTomorrow(date)) return { label: "Tomorrow", urgent: false };
    if (isPast(date)) return { label: `Overdue · ${format(date, "MMM d")}`, overdue: true };
    return { label: format(date, "MMM d, yyyy"), urgent: false };
  } catch {
    return null;
  }
}

/**
 * Filter tasks based on a search query.
 */
export function filterTasks(tasks, query) {
  if (!query.trim()) return tasks;
  const q = query.toLowerCase();
  return tasks.filter(
    (t) =>
      t.title.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.priority.toLowerCase().includes(q)
  );
}

/**
 * Get task statistics.
 */
export function getStats(tasks) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const overdue = tasks.filter(
    (t) => !t.completed && t.deadline && isPast(parseISO(t.deadline))
  ).length;
  const pending = total - completed;
  return { total, completed, pending, overdue };
}
