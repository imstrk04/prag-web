"use client";

interface QuerySectionProps {
  query: string;
  onQueryChange: (val: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
  disabled: boolean;
}

export default function QuerySection({
  query,
  onQueryChange,
  onSubmit,
  isLoading,
  disabled,
}: QuerySectionProps) {
  return (
    <div className="neo-card p-6">
      <h2 className="text-lg font-heading font-bold mb-4 flex items-center gap-2">
        <div className="w-8 h-8 bg-neo-accent border-3 border-neo-border rounded-lg shadow-neo-sm flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </div>
        Query
      </h2>
      <div className="flex gap-3">
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !disabled && onSubmit()}
          placeholder="Ask me anything about rehabilitation, stroke, cognition..."
          className="neo-input flex-1"
          disabled={isLoading}
        />
        <button
          onClick={onSubmit}
          disabled={disabled || isLoading || !query.trim()}
          className="neo-btn-primary whitespace-nowrap"
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Generating...
            </div>
          ) : (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
              Generate
            </>
          )}
        </button>
      </div>
    </div>
  );
}
