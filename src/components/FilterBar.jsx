import React from "react";
import { Search, X, SortAsc } from "lucide-react";

const SORT_OPTIONS = [
  { value: "priority", label: "Priority" },
  { value: "deadline", label: "Deadline" },
  { value: "created", label: "Newest" },
  { value: "alpha", label: "A → Z" },
];

/**
 * FilterBar — search input + sort selector.
 */
export default function FilterBar({ searchQuery, onSearchChange, sortBy, onSortChange }) {
  return (
    <div className="flex items-center gap-2">
      {/* Search */}
      <div className="relative flex-1">
        <Search
          size={14}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40 pointer-events-none"
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search tasks…"
          className="input-field pl-8 pr-8"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange("")}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink/40 hover:text-ink transition-colors"
          >
            <X size={13} />
          </button>
        )}
      </div>

      {/* Sort */}
      <div className="relative flex-shrink-0">
        <SortAsc
          size={14}
          className="absolute left-2.5 top-1/2 -translate-y-1/2 text-ink/40 pointer-events-none"
        />
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="input-field pl-8 w-[130px] appearance-none cursor-pointer"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
