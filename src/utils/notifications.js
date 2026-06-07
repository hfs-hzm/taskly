// ─── Sound Alert ─────────────────────────────────────────────────────────────
/**
 * Play an alert sound using the Web Audio API (no external files needed).
 * @param {"warning"|"urgent"|"overdue"} type
 */
export function playAlertSound(type = "warning") {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();

    const patterns = {
      warning: [
        { freq: 523, start: 0, dur: 0.15 },
        { freq: 659, start: 0.18, dur: 0.15 },
        { freq: 784, start: 0.36, dur: 0.25 },
      ],
      urgent: [
        { freq: 880, start: 0, dur: 0.12 },
        { freq: 880, start: 0.16, dur: 0.12 },
        { freq: 1047, start: 0.32, dur: 0.3 },
      ],
      overdue: [
        { freq: 392, start: 0, dur: 0.2 },
        { freq: 349, start: 0.25, dur: 0.2 },
        { freq: 330, start: 0.5, dur: 0.35 },
      ],
    };

    const notes = patterns[type] || patterns.warning;
    notes.forEach(({ freq, start, dur }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = freq;
      osc.type = "sine";
      gain.gain.setValueAtTime(0, ctx.currentTime + start);
      gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + start + 0.02);
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + start + dur);
      osc.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime + start + dur + 0.05);
    });
  } catch (e) {
    console.warn("Audio alert failed:", e);
  }
}

// ─── Browser Notification Permission ────────────────────────────────────────
export async function requestNotificationPermission() {
  if (!("Notification" in window)) return "denied";
  if (Notification.permission === "granted") return "granted";
  if (Notification.permission !== "denied") {
    return await Notification.requestPermission();
  }
  return Notification.permission;
}

// ─── Show Browser Notification ───────────────────────────────────────────────
export function showBrowserNotification(title, body, tag) {
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  new Notification(title, { body, icon: "/favicon.ico", tag });
}

// ─── Schedule Multi-Stage Notifications ─────────────────────────────────────
/**
 * Schedules up to 3 reminders per task:
 *   1 hour before  → gentle warning sound + browser notification
 *   15 min before  → urgent sound + browser notification
 *   At deadline    → overdue sound + browser notification
 *
 * @param {Object} task
 * @param {Map}    timeoutMap   — taskId → [timeoutId, ...]
 * @param {Function} onToast   — (toast) => void  to show in-app toast
 */
export function scheduleNotification(task, timeoutMap, onToast) {
  if (!task.deadline || task.completed) return;

  cancelNotification(task.id, timeoutMap);

  const now = Date.now();
  const deadline = new Date(task.deadline).getTime();
  const ids = [];

  const stages = [
    {
      offset: 60 * 60 * 1000,          // 1 hour before
      sound: "warning",
      emoji: "⏰",
      label: "Due in 1 hour",
      color: "amber",
    },
    {
      offset: 15 * 60 * 1000,          // 15 min before
      sound: "urgent",
      emoji: "🔔",
      label: "Due in 15 minutes!",
      color: "orange",
    },
    {
      offset: 0,                        // At deadline
      sound: "overdue",
      emoji: "🚨",
      label: "OVERDUE now!",
      color: "red",
    },
  ];

  stages.forEach(({ offset, sound, emoji, label, color }) => {
    const fireAt = deadline - offset;
    if (fireAt <= now) return; // already past

    const delay = fireAt - now;
    const id = setTimeout(() => {
      playAlertSound(sound);
      showBrowserNotification(
        `${emoji} ${task.title}`,
        `${label} · Priority: ${task.priority}`,
        `task-${task.id}-${offset}`
      );
      if (onToast) {
        onToast({
          id: `${task.id}-${offset}`,
          title: task.title,
          message: label,
          color,
          sound,
        });
      }
    }, delay);

    ids.push(id);
  });

  if (ids.length > 0) {
    timeoutMap.set(task.id, ids);
  }
}

// ─── Cancel All Timers for a Task ────────────────────────────────────────────
export function cancelNotification(taskId, timeoutMap) {
  if (timeoutMap.has(taskId)) {
    timeoutMap.get(taskId).forEach(clearTimeout);
    timeoutMap.delete(taskId);
  }
}
