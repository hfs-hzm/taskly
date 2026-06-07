import React from "react";
import { Bell, X } from "lucide-react";

/**
 * NotificationBanner — prompts user to enable notifications if not yet granted.
 */
export default function NotificationBanner({ onRequest, onDismiss }) {
  return (
    <div className="flex items-center gap-3 bg-ink text-cream px-4 py-3 rounded-xl text-sm font-body animate-slide-in">
      <Bell size={16} className="flex-shrink-0 text-accent-amber" />
      <p className="flex-1">
        Enable notifications to get{" "}
        <span className="font-medium">deadline reminders</span> 30 min before tasks are due.
      </p>
      <button
        onClick={onRequest}
        className="flex-shrink-0 bg-cream text-ink text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-cream-dark transition-colors"
      >
        Enable
      </button>
      <button
        onClick={onDismiss}
        className="flex-shrink-0 text-cream/40 hover:text-cream transition-colors"
      >
        <X size={14} />
      </button>
    </div>
  );
}
