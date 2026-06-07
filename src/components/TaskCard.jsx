import React, { useState } from "react";
import { Pencil, Trash2, Clock, ChevronDown, ChevronUp } from "lucide-react";
import { PRIORITY_LEVELS, formatDeadline } from "../utils/taskHelpers";
import { playAlertSound } from "../utils/notifications";
import { format, parseISO } from "date-fns";

export default function TaskCard({ task, onToggle, onEdit, onDelete, soundEnabled }) {
  const [expanded, setExpanded] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const priority = PRIORITY_LEVELS[task.priority];
  const deadline = formatDeadline(task.deadline);

  const handleToggle = () => {
    if (!task.completed && soundEnabled) {
      // Play a tiny "done" chime
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const notes = [523, 659, 784];
        notes.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.frequency.value = freq;
          osc.type = "sine";
          const t = ctx.currentTime + i * 0.1;
          gain.gain.setValueAtTime(0, t);
          gain.gain.linearRampToValueAtTime(0.2, t + 0.02);
          gain.gain.linearRampToValueAtTime(0, t + 0.15);
          osc.start(t);
          osc.stop(t + 0.2);
        });
      } catch (e) {}
    }
    onToggle(task.id);
  };

  const handleDelete = () => {
    if (confirmDelete) {
      onDelete(task.id);
    } else {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 2500);
    }
  };

  return (
    <div
      className={`task-card group animate-slide-in ${task.completed ? "opacity-60" : ""}
        ${deadline?.overdue && !task.completed ? "border-l-4 border-l-accent-red" : ""}
        ${deadline?.urgent && !task.completed ? "border-l-4 border-l-amber-400" : ""}`}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={handleToggle}
          className={`mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center
            transition-all duration-200 ${
              task.completed
                ? "bg-ink border-ink"
                : "border-ink/30 hover:border-ink/60 hover:bg-ink/5"
            }`}
          aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
        >
          {task.completed && (
            <svg className="w-2.5 h-2.5 text-cream animate-check-pop" viewBox="0 0 10 10" fill="none">
              <path d="M1.5 5L4 7.5L8.5 2.5" stroke="currentColor" strokeWidth="1.5"
                strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className={`font-body font-medium text-sm leading-snug ${
                task.completed ? "line-through text-ink/40" : "text-ink"
              }`}>
                {task.title}
              </h3>

              <div className="flex flex-wrap items-center gap-2 mt-1.5">
                {/* Priority badge */}
                <span className={`priority-badge border ${priority.color}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${priority.dot}`} />
                  {priority.label}
                </span>

                {/* Deadline */}
                {deadline && (
                  <span className={`flex items-center gap-1 text-xs font-mono ${
                    deadline.overdue
                      ? "text-accent-red font-medium"
                      : deadline.urgent
                      ? "text-amber-600 font-medium"
                      : "text-ink/50"
                  }`}>
                    <Clock size={10} />
                    {deadline.label}
                  </span>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
              {task.description && (
                <button
                  onClick={() => setExpanded((e) => !e)}
                  className="p-1.5 rounded-lg text-ink/40 hover:text-ink hover:bg-ink/5 transition-all"
                >
                  {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
              )}
              <button
                onClick={() => onEdit(task)}
                className="p-1.5 rounded-lg text-ink/40 hover:text-accent-blue hover:bg-accent-blue/10 transition-all"
                aria-label="Edit task"
              >
                <Pencil size={14} />
              </button>
              <button
                onClick={handleDelete}
                className={`p-1.5 rounded-lg transition-all ${
                  confirmDelete
                    ? "text-accent-red bg-red-50 animate-shake"
                    : "text-ink/40 hover:text-accent-red hover:bg-red-50"
                }`}
                title={confirmDelete ? "Click again to confirm" : "Delete"}
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>

          {/* Expandable description */}
          {task.description && expanded && (
            <p className="mt-2 text-xs text-ink/60 font-body leading-relaxed border-t border-cream-dark pt-2 animate-fade-in">
              {task.description}
            </p>
          )}

          {/* Completed timestamp */}
          {task.completed && task.completedAt && (
            <p className="mt-1 text-xs text-ink/30 font-mono">
              ✓ {format(parseISO(task.completedAt), "MMM d 'at' h:mm a")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
