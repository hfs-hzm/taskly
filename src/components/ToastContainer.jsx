import React, { useEffect } from "react";
import { X, Bell, AlertTriangle, AlertOctagon } from "lucide-react";

const COLOR_MAP = {
  amber: {
    bg: "bg-amber-50 border-amber-200",
    icon: "text-amber-500",
    bar: "bg-amber-400",
    IconComp: Bell,
  },
  orange: {
    bg: "bg-orange-50 border-orange-200",
    icon: "text-orange-500",
    bar: "bg-orange-500",
    IconComp: AlertTriangle,
  },
  red: {
    bg: "bg-red-50 border-red-200",
    icon: "text-red-500",
    bar: "bg-red-500",
    IconComp: AlertOctagon,
  },
};

/**
 * Single toast item — auto-dismisses after 6 seconds.
 */
function Toast({ toast, onDismiss }) {
  const cfg = COLOR_MAP[toast.color] || COLOR_MAP.amber;
  const { IconComp } = cfg;

  useEffect(() => {
    const t = setTimeout(() => onDismiss(toast.id), 6000);
    return () => clearTimeout(t);
  }, [toast.id, onDismiss]);

  return (
    <div
      className={`relative flex items-start gap-3 w-80 rounded-xl border shadow-lg p-4 
                  overflow-hidden animate-slide-in cursor-pointer ${cfg.bg}`}
      onClick={() => onDismiss(toast.id)}
    >
      {/* Animated progress bar */}
      <div
        className={`absolute bottom-0 left-0 h-0.5 ${cfg.bar}`}
        style={{ animation: "shrink 6s linear forwards" }}
      />

      <div className={`mt-0.5 flex-shrink-0 ${cfg.icon}`}>
        <IconComp size={18} />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-body font-semibold text-ink leading-tight truncate">
          {toast.title}
        </p>
        <p className="text-xs text-ink/60 font-body mt-0.5">{toast.message}</p>
      </div>

      <button
        className="flex-shrink-0 text-ink/30 hover:text-ink/60 transition-colors"
        onClick={(e) => { e.stopPropagation(); onDismiss(toast.id); }}
      >
        <X size={14} />
      </button>

      <style>{`
        @keyframes shrink {
          from { width: 100%; }
          to   { width: 0%;   }
        }
      `}</style>
    </div>
  );
}

/**
 * ToastContainer — renders all active toasts in the bottom-right corner.
 * Props:
 *   toasts: Array<{ id, title, message, color }>
 *   onDismiss: (id) => void
 */
export default function ToastContainer({ toasts, onDismiss }) {
  if (toasts.length === 0) return null;
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 items-end">
      {toasts.map((t) => (
        <Toast key={t.id} toast={t} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
