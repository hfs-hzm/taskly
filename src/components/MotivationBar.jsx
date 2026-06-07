import React, { useState, useEffect } from "react";
import { Flame, Quote } from "lucide-react";

const QUOTES = [
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Done is better than perfect.", author: "Sheryl Sandberg" },
  { text: "Focus on being productive instead of busy.", author: "Tim Ferriss" },
  { text: "Small steps every day lead to big results.", author: "Unknown" },
  { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
];

/**
 * MotivationBar — shows daily quote + completion streak.
 * Props:
 *   streak: number (days in a row with completed tasks)
 *   completedToday: number
 */
export default function MotivationBar({ streak, completedToday }) {
  const [quote] = useState(() => QUOTES[new Date().getDay() % QUOTES.length]);
  const [visible, setVisible] = useState(true);

  useEffect(() => { setVisible(true); }, []);

  if (!visible) return null;

  return (
    <div className="bg-ink/5 border border-ink/10 rounded-xl px-4 py-3 flex items-start gap-3 animate-fade-in">
      <Quote size={14} className="text-ink/30 flex-shrink-0 mt-0.5" />
      <div className="flex-1 min-w-0">
        <p className="text-xs text-ink/60 font-body italic leading-relaxed">
          "{quote.text}"
        </p>
        <p className="text-xs text-ink/30 font-mono mt-0.5">— {quote.author}</p>
      </div>
      {streak > 0 && (
        <div className="flex-shrink-0 flex items-center gap-1 bg-amber-100 border border-amber-200 rounded-lg px-2 py-1">
          <Flame size={13} className="text-amber-500" />
          <span className="text-xs font-mono font-bold text-amber-700">{streak}d</span>
        </div>
      )}
    </div>
  );
}
