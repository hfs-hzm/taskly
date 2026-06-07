import React from "react";
import { ClipboardList, SearchX } from "lucide-react";

/**
 * EmptyState — shown when there are no tasks or no search results.
 */
export default function EmptyState({ hasQuery }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
      {hasQuery ? (
        <>
          <SearchX size={36} className="text-ink/20 mb-3" />
          <p className="font-display font-bold text-lg text-ink/40">No results found</p>
          <p className="text-sm text-ink/30 font-body mt-1">
            Try a different keyword or clear your search.
          </p>
        </>
      ) : (
        <>
          <ClipboardList size={36} className="text-ink/20 mb-3" />
          <p className="font-display font-bold text-lg text-ink/40">All clear!</p>
          <p className="text-sm text-ink/30 font-body mt-1">
            Add a task to get started.
          </p>
        </>
      )}
    </div>
  );
}
