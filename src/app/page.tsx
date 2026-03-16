"use client";

import { useState, useCallback } from "react";
import type { LearnerProfile, QueryResponse } from "@/types";
import Sidebar from "@/components/Sidebar";
import QuerySection from "@/components/QuerySection";
import ComparisonView from "@/components/ComparisonView";

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedParticipant, setSelectedParticipant] = useState("");
  const [alpha, setAlpha] = useState(0.5);
  const [profile, setProfile] = useState<LearnerProfile | null>(null);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<QueryResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleParticipantChange = useCallback(async (id: string) => {
    setSelectedParticipant(id);
    setProfile(null);
    setResponse(null);
    setError(null);
    if (!id) return;
    try {
      const res = await fetch(`/api/profile/${id}`);
      const data = await res.json();
      if (data.profile) setProfile(data.profile);
      else setError(data.error || "Failed to load profile");
    } catch {
      setError("Failed to load profile");
    }
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!query.trim() || !selectedParticipant) return;
    setIsLoading(true);
    setError(null);
    setResponse(null);
    try {
      const res = await fetch("/api/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: query.trim(),
          participantId: selectedParticipant,
          alpha,
        }),
      });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setResponse(data as QueryResponse);
      }
    } catch {
      setError("Failed to generate response. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [query, selectedParticipant, alpha]);

  return (
    <div className="flex min-h-screen">
      <Sidebar
        selectedParticipant={selectedParticipant}
        onParticipantChange={handleParticipantChange}
        alpha={alpha}
        onAlphaChange={setAlpha}
        profile={profile}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      <main className="flex-1 min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-neo-bg/80 backdrop-blur-sm border-b-3 border-neo-border">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden w-10 h-10 neo-btn-outline p-0 flex items-center justify-center"
                aria-label="Open menu"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M3 12h18M3 6h18M3 18h18" />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-heading font-bold tracking-tight">
                  PRAG vs Standard RAG
                </h1>
                <p className="text-sm text-neo-muted">
                  Compare personalised and standard retrieval-augmented generation
                </p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <span className="neo-badge bg-neo-secondary/10 text-neo-secondary border-neo-secondary/30">
                Groq
              </span>
              <span className="neo-badge bg-neo-primary/10 text-neo-primary border-neo-primary/30">
                LLaMA 3.3 70B
              </span>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-6 space-y-6 max-w-6xl mx-auto">
          <QuerySection
            query={query}
            onQueryChange={setQuery}
            onSubmit={handleSubmit}
            isLoading={isLoading}
            disabled={!selectedParticipant}
          />

          {/* Empty State */}
          {!response && !error && !isLoading && (
            <div className="neo-card p-12 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-neo-primary/10 border-3 border-neo-primary/30 rounded-2xl shadow-neo-sm flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2">
                  <path d="M12 2a8 8 0 00-8 8c0 3.4 2.1 6.3 5 7.5V20a1 1 0 001 1h4a1 1 0 001-1v-2.5c2.9-1.2 5-4.1 5-7.5a8 8 0 00-8-8z" />
                  <path d="M9 22h6" />
                </svg>
              </div>
              <h3 className="text-xl font-heading font-bold mb-2">
                {selectedParticipant
                  ? "Ready to Compare"
                  : "Select a Participant"}
              </h3>
              <p className="text-neo-muted max-w-md mx-auto">
                {selectedParticipant
                  ? "Enter a query above to see how personalised RAG compares to standard retrieval-augmented generation."
                  : "Choose a participant from the sidebar to load their learner profile and start comparing responses."}
              </p>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="neo-card p-5 bg-red-50 border-neo-danger">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-neo-danger border-2 border-neo-border rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M15 9l-6 6M9 9l6 6" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-heading font-bold text-neo-danger">
                    Error
                  </h4>
                  <p className="text-sm text-neo-text/80 mt-1">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Loading */}
          {isLoading && (
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="neo-card p-6 animate-pulse">
                  <div className="h-4 bg-neo-border/20 rounded w-1/3 mb-4" />
                  <div className="space-y-2">
                    <div className="h-3 bg-neo-border/10 rounded w-full" />
                    <div className="h-3 bg-neo-border/10 rounded w-5/6" />
                    <div className="h-3 bg-neo-border/10 rounded w-4/6" />
                  </div>
                </div>
              ))}
              <p className="text-center text-sm text-neo-muted font-medium animate-pulse">
                Embedding query, searching corpus, generating responses with Groq...
              </p>
            </div>
          )}

          {/* Results */}
          {response && (
            <ComparisonView
              response={response}
              participantId={selectedParticipant}
            />
          )}
        </div>
      </main>
    </div>
  );
}
