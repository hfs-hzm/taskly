import React, { useState, useEffect, useRef } from "react";
import { X, Plus, Calendar, Flag, AlignLeft } from "lucide-react";
import { PRIORITY_LEVELS } from "../utils/taskHelpers";

const DEFAULT_FORM = {
  title: "",
  description: "",
  deadline: "",
  priority: "medium",
};

/**
 * TaskForm — modal for creating or editing a task.
 * Props:
 *   isOpen: boolean
 *   onClose: () => void
 *   onSubmit: (fields) => void
 *   initialData: task object (when editing)
 */
export default function TaskForm({ isOpen, onClose, onSubmit, initialData }) {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [errors, setErrors] = useState({});
  const titleRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setForm(initialData ? { ...initialData } : DEFAULT_FORM);
      setErrors({});
      setTimeout(() => titleRef.current?.focus(), 100);
    }
  }, [isOpen, initialData]);

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Task title is required.";
    if (form.title.trim().length > 100)
      newErrors.title = "Title must be under 100 characters.";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onSubmit(form);
    onClose();
  };

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-ink/30 backdrop-blur-sm animate-fade-in" />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-cream rounded-2xl shadow-2xl border border-cream-dark animate-slide-in overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-cream-dark bg-white/50">
          <h2 className="font-display font-bold text-xl text-ink">
            {initialData ? "Edit Task" : "New Task"}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-ink/10 transition-colors text-ink/50 hover:text-ink"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5">
          {/* Title */}
          <div>
            <label className="block text-xs font-mono font-medium text-ink/50 mb-1.5 uppercase tracking-wider">
              Task Title *
            </label>
            <div className="relative">
              <input
                ref={titleRef}
                type="text"
                value={form.title}
                onChange={set("title")}
                placeholder="What needs to be done?"
                className={`input-field pr-10 ${errors.title ? "ring-2 ring-accent-red/40 border-accent-red/40" : ""}`}
                maxLength={100}
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-ink/30 font-mono">
                {form.title.length}/100
              </span>
            </div>
            {errors.title && (
              <p className="text-xs text-accent-red mt-1 font-body">{errors.title}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-mono font-medium text-ink/50 mb-1.5 uppercase tracking-wider">
              <AlignLeft size={11} /> Description
            </label>
            <textarea
              value={form.description}
              onChange={set("description")}
              placeholder="Add details (optional)"
              rows={3}
              className="input-field resize-none"
            />
          </div>

          {/* Deadline + Priority row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-mono font-medium text-ink/50 mb-1.5 uppercase tracking-wider">
                <Calendar size={11} /> Deadline
              </label>
              <input
                type="datetime-local"
                value={form.deadline}
                onChange={set("deadline")}
                className="input-field text-xs"
                min={new Date().toISOString().slice(0, 16)}
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-mono font-medium text-ink/50 mb-1.5 uppercase tracking-wider">
                <Flag size={11} /> Priority
              </label>
              <select
                value={form.priority}
                onChange={set("priority")}
                className="input-field"
              >
                {Object.entries(PRIORITY_LEVELS).map(([key, { label }]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-1">
            <button type="button" onClick={onClose} className="btn-ghost">
              Cancel
            </button>
            <button type="submit" className="btn-primary flex items-center gap-2">
              <Plus size={16} />
              {initialData ? "Save Changes" : "Add Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
