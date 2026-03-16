"use client";

import { useState, useEffect } from "react";
import type { LearnerProfile } from "@/types";
import ProfileViewer from "./ProfileViewer";

interface SidebarProps {
  selectedParticipant: string;
  onParticipantChange: (id: string) => void;
  alpha: number;
  onAlphaChange: (val: number) => void;
  profile: LearnerProfile | null;
  isOpen: boolean;
  onToggle: () => void;
}

export default function Sidebar({
  selectedParticipant,
  onParticipantChange,
  alpha,
  onAlphaChange,
  profile,
  isOpen,
  onToggle,
}: SidebarProps) {
  const [participants, setParticipants] = useState<string[]>([]);

  useEffect(() => {
    fetch("/api/participants")
      .then((r) => r.json())
      .then((d) => setParticipants(d.participants || []))
      .catch(console.error);
  }, []);

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-80 bg-neo-surface border-r-3 border-neo-border
          z-50 transform transition-transform duration-200 ease-in-out overflow-y-auto scrollbar-thin
          ${isOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:static lg:z-auto`}
      >
        <div className="p-6 space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-neo-primary border-3 border-neo-border rounded-lg shadow-neo-sm flex items-center justify-center">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2a8 8 0 0 0-8 8c0 3.4 2.1 6.3 5 7.5V20a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-2.5c2.9-1.2 5-4.1 5-7.5a8 8 0 0 0-8-8z" />
                  <path d="M9 22h6" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-heading font-bold tracking-tight">
                  PRAG
                </h1>
                <p className="text-xs text-neo-muted font-medium">
                  Personalised RAG
                </p>
              </div>
            </div>
            <button
              onClick={onToggle}
              className="lg:hidden absolute top-4 right-4 w-8 h-8 flex items-center justify-center
                         border-2 border-neo-border rounded-md hover:bg-neo-bg"
              aria-label="Close sidebar"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="h-px bg-neo-border" />

          {/* Participant Selector */}
          <div>
            <label className="block font-heading font-bold text-sm mb-2">
              Select Participant
            </label>
            <select
              value={selectedParticipant}
              onChange={(e) => onParticipantChange(e.target.value)}
              className="neo-input cursor-pointer"
            >
              <option value="">Choose...</option>
              {participants.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          {/* Alpha Slider */}
          <div>
            <label className="block font-heading font-bold text-sm mb-2">
              Personalization Strength
            </label>
            <div className="neo-card-sm p-4">
              <div className="flex justify-between items-center mb-3">
                <span className="neo-tag bg-neo-bg">Alpha</span>
                <span className="font-mono font-bold text-neo-primary text-lg">
                  {alpha.toFixed(1)}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={alpha}
                onChange={(e) => onAlphaChange(parseFloat(e.target.value))}
                className="w-full h-3 bg-neo-bg border-2 border-neo-border rounded-full appearance-none
                           cursor-pointer accent-neo-primary
                           [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6
                           [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-neo-primary
                           [&::-webkit-slider-thumb]:border-3 [&::-webkit-slider-thumb]:border-neo-border
                           [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-neo-sm
                           [&::-webkit-slider-thumb]:cursor-pointer"
              />
              <div className="flex justify-between text-xs text-neo-muted mt-1 font-medium">
                <span>Semantic Only</span>
                <span>Max Personal</span>
              </div>
            </div>
          </div>

          {/* Profile Viewer */}
          {profile && (
            <div>
              <label className="block font-heading font-bold text-sm mb-2">
                Learner Profile
              </label>
              <ProfileViewer profile={profile} />
            </div>
          )}

          {/* Status */}
          {selectedParticipant && profile && (
            <div className="neo-card-sm p-3 bg-emerald-50 border-neo-secondary">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 bg-neo-secondary rounded-full animate-pulse" />
                <span className="text-sm font-bold text-neo-secondary">
                  Ready — {selectedParticipant}
                </span>
              </div>
            </div>
          )}

          {/* LLM Provider Info */}
          <div className="neo-card-sm p-3 bg-violet-50 border-neo-primary/30">
            <p className="text-xs font-bold text-neo-primary mb-1">LLM Provider</p>
            <p className="text-xs text-neo-muted">
              Groq &middot; llama-3.3-70b-versatile
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
