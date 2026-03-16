"use client";

import { useState } from "react";
import type { QueryResponse } from "@/types";
import RetrievedChunks from "./RetrievedChunks";

interface ComparisonViewProps {
  response: QueryResponse;
  participantId: string;
}

export default function ComparisonView({
  response,
  participantId,
}: ComparisonViewProps) {
  const [showStdContext, setShowStdContext] = useState(false);
  const [showPragContext, setShowPragContext] = useState(false);

  return (
    <div className="space-y-6">
      {/* Initial Retrieval */}
      <RetrievedChunks
        chunks={response.initialRetrieval}
        title="Initial Retrieval (Top 5)"
      />

      {/* Comparison Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Standard RAG */}
        <div className="neo-card overflow-hidden">
          <div className="p-4 bg-neo-blue/10 border-b-3 border-neo-border flex items-center gap-3">
            <div className="w-8 h-8 bg-neo-blue border-3 border-neo-border rounded-lg shadow-neo-sm flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
              </svg>
            </div>
            <div>
              <h3 className="font-heading font-bold text-base">Standard RAG</h3>
              <p className="text-xs text-neo-muted">
                Top 3 chunks by semantic similarity
              </p>
            </div>
          </div>
          <div className="p-5">
            <div className="prose prose-sm max-w-none text-neo-text/90 leading-relaxed whitespace-pre-wrap">
              {response.standardRAG.answer}
            </div>
            <div className="mt-4">
              <button
                onClick={() => setShowStdContext(!showStdContext)}
                className="neo-btn-outline text-xs py-1.5 px-3"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className={`transition-transform ${showStdContext ? "rotate-180" : ""}`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
                {showStdContext ? "Hide" : "Show"} Context
              </button>
              {showStdContext && (
                <div className="mt-3 p-3 bg-neo-bg border-2 border-dashed border-neo-border/30 rounded-lg">
                  <p className="text-xs text-neo-muted leading-relaxed whitespace-pre-wrap">
                    {response.standardRAG.context}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* PRAG */}
        <div className="neo-card overflow-hidden">
          <div className="p-4 bg-neo-primary/10 border-b-3 border-neo-border flex items-center gap-3">
            <div className="w-8 h-8 bg-neo-primary border-3 border-neo-border rounded-lg shadow-neo-sm flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M12 2a8 8 0 00-8 8c0 3.4 2.1 6.3 5 7.5V20a1 1 0 001 1h4a1 1 0 001-1v-2.5c2.9-1.2 5-4.1 5-7.5a8 8 0 00-8-8z" />
                <path d="M9 22h6" />
              </svg>
            </div>
            <div>
              <h3 className="font-heading font-bold text-base">
                Personalised PRAG
              </h3>
              <p className="text-xs text-neo-muted">
                {response.prag.alpha > 0
                  ? `Re-ranked for ${participantId} (α=${response.prag.alpha.toFixed(1)})`
                  : "Same as Standard (α=0)"}
              </p>
            </div>
          </div>
          <div className="p-5">
            <div className="prose prose-sm max-w-none text-neo-text/90 leading-relaxed whitespace-pre-wrap">
              {response.prag.answer}
            </div>
            <div className="mt-4 space-y-3">
              <button
                onClick={() => setShowPragContext(!showPragContext)}
                className="neo-btn-outline text-xs py-1.5 px-3"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className={`transition-transform ${showPragContext ? "rotate-180" : ""}`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
                {showPragContext ? "Hide" : "Show"} Context
              </button>
              {showPragContext && (
                <div className="mt-3 p-3 bg-neo-bg border-2 border-dashed border-neo-border/30 rounded-lg">
                  <p className="text-xs text-neo-muted leading-relaxed whitespace-pre-wrap">
                    {response.prag.context}
                  </p>
                </div>
              )}
              {response.prag.alpha > 0 && (
                <RetrievedChunks
                  chunks={response.prag.chunks}
                  title="Re-ranked Chunks (Top 3)"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
