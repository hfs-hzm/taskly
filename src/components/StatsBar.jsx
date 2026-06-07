import React from "react";
import { CheckCircle2, Circle, AlertTriangle, LayoutList } from "lucide-react";

/**
 * StatsBar — compact stats summary shown at the top.
 */
export default function StatsBar({ stats }) {
  const { total, completed, pending, overdue } = stats;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="bg-white/60 border border-cream-dark rounded-xl p-4 space-y-3">
      {/* Progress bar */}
      <div>
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs font-mono text-ink/50">Progress</span>
          <span className="text-xs font-mono font-medium text-ink">{pct}%</span>
        </div>
        <div className="h-1.5 bg-cream-dark rounded-full overflow-hidden">
          <div
            className="h-full bg-ink rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Counters */}
      <div className="grid grid-cols-4 gap-2">
        <StatChip icon={<LayoutList size={13} />} label="Total" value={total} />
        <StatChip icon={<Circle size={13} />} label="Pending" value={pending} />
        <StatChip
          icon={<CheckCircle2 size={13} />}
          label="Done"
          value={completed}
          accent="text-accent-green"
        />
        <StatChip
          icon={<AlertTriangle size={13} />}
          label="Overdue"
          value={overdue}
          accent={overdue > 0 ? "text-accent-red" : undefined}
        />
      </div>
    </div>
  );
}

function StatChip({ icon, label, value, accent }) {
  return (
    <div className="text-center">
      <div className={`flex items-center justify-center gap-0.5 mb-0.5 ${accent || "text-ink/50"}`}>
        {icon}
      </div>
      <div className={`text-lg font-display font-bold leading-none ${accent || "text-ink"}`}>
        {value}
      </div>
      <div className="text-xs font-mono text-ink/40 mt-0.5">{label}</div>
    </div>
  );
}
