"use client";

import { useState } from "react";
import type { LearnerProfile } from "@/types";

interface ProfileViewerProps {
  profile: LearnerProfile;
}

const LABELS: Record<keyof LearnerProfile, { label: string; color: string; lowLabel: string; highLabel: string }> = {
  prefers_low_complexity: {
    label: "Simpler Language",
    color: "bg-neo-accent",
    lowLabel: "Complex OK",
    highLabel: "Simple",
  },
  overloaded_by_jargon: {
    label: "Jargon Sensitivity",
    color: "bg-neo-danger",
    lowLabel: "Tolerates",
    highLabel: "Dislikes",
  },
  prefers_concrete: {
    label: "Concreteness",
    color: "bg-neo-blue",
    lowLabel: "Abstract",
    highLabel: "Concrete",
  },
  benefits_from_step_by_step: {
    label: "Step-by-Step",
    color: "bg-neo-secondary",
    lowLabel: "No",
    highLabel: "Yes",
  },
};

export default function ProfileViewer({ profile }: ProfileViewerProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="neo-card-sm overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-3 flex items-center justify-between hover:bg-neo-bg/50 transition-colors"
      >
        <span className="text-sm font-bold">Profile Details</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {expanded && (
        <div className="px-3 pb-3 space-y-3">
          {(Object.keys(LABELS) as (keyof LearnerProfile)[]).map((key) => {
            const val = profile[key];
            const meta = LABELS[key];
            return (
              <div key={key}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold">{meta.label}</span>
                  <span className="font-mono text-xs font-bold">
                    {val.toFixed(2)}
                  </span>
                </div>
                <div className="h-4 bg-neo-bg border-2 border-neo-border rounded-full overflow-hidden">
                  <div
                    className={`h-full ${meta.color} rounded-full transition-all duration-300`}
                    style={{ width: `${Math.max(val * 100, 4)}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-neo-muted mt-0.5">
                  <span>{meta.lowLabel}</span>
                  <span>{meta.highLabel}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
