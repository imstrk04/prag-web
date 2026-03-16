"use client";

import { useState } from "react";
import type { RetrievedChunk } from "@/types";

interface RetrievedChunksProps {
  chunks: RetrievedChunk[];
  title: string;
}

export default function RetrievedChunks({ chunks, title }: RetrievedChunksProps) {
  const [expanded, setExpanded] = useState(false);

  if (!chunks.length) return null;

  return (
    <div className="neo-card-sm overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-4 flex items-center justify-between hover:bg-neo-bg/50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-neo-cyan border-2 border-neo-border rounded-md flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
              <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
            </svg>
          </div>
          <span className="text-sm font-bold">{title}</span>
          <span className="neo-tag bg-neo-bg text-neo-muted">{chunks.length}</span>
        </div>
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
        <div className="px-4 pb-4 space-y-3">
          {chunks.map((chunk, idx) => (
            <div
              key={chunk.id}
              className="p-3 bg-neo-bg border-2 border-neo-border/30 rounded-lg"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="neo-badge bg-neo-primary/10 text-neo-primary border-neo-primary/30">
                  #{idx + 1}
                </span>
                <span className="neo-tag bg-neo-secondary/10 text-neo-secondary border-neo-secondary/30">
                  sim: {chunk.similarity_score.toFixed(3)}
                </span>
                {"final_score" in chunk && (
                  <span className="neo-tag bg-neo-accent/20 text-neo-text border-neo-accent/40">
                    final: {(chunk as { final_score: number }).final_score.toFixed(3)}
                  </span>
                )}
                {chunk.style_tag && (
                  <span className="neo-tag bg-neo-pink/10 text-neo-pink border-neo-pink/30">
                    {chunk.style_tag}
                  </span>
                )}
              </div>
              <p className="text-sm text-neo-text/80 leading-relaxed line-clamp-3">
                {chunk.chunk_text}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
