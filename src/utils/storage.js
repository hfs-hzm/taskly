const STORAGE_KEY = "taskly_tasks";
const SETTINGS_KEY = "taskly_settings";

/**
 * Load tasks from localStorage.
 * @returns {Array} Array of task objects
 */
export function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error("Failed to load tasks:", err);
    return [];
  }
}

/**
 * Save tasks to localStorage.
 * @param {Array} tasks - Array of task objects
 */
export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (err) {
    console.error("Failed to save tasks:", err);
  }
}

/**
 * Load app settings from localStorage.
 * @returns {Object} Settings object
 */
export function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return raw
      ? JSON.parse(raw)
      : { notificationsEnabled: true, soundEnabled: true, sortBy: "priority" };
  } catch (err) {
    return { notificationsEnabled: true, sortBy: "priority" };
  }
}

/**
 * Save app settings to localStorage.
 * @param {Object} settings - Settings object
 */
export function saveSettings(settings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (err) {
    console.error("Failed to save settings:", err);
  }
}
