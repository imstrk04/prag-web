import type { LearnerProfile, RetrievedChunk, RerankedChunk } from "@/types";

function matchScore(
  profile: LearnerProfile,
  chunk: RetrievedChunk
): number {
  let score = 0;
  score +=
    (profile.prefers_low_complexity ?? 0.5) *
    (1 - (chunk.complexity_score ?? 0.5));
  score +=
    (profile.prefers_concrete ?? 0.5) * (chunk.concreteness_score ?? 0.5);
  score +=
    (profile.overloaded_by_jargon ?? 0.5) *
    (1 - (chunk.jargon_density ?? 0.5));
  if (chunk.style_tag === "step_by_step") {
    score += profile.benefits_from_step_by_step ?? 0.5;
  }
  return score / 4.0;
}

export function rerank(
  retrievedChunks: RetrievedChunk[],
  profile: LearnerProfile,
  alpha: number
): RerankedChunk[] {
  const reranked: RerankedChunk[] = retrievedChunks.map((chunk) => {
    const relevance = Math.max(0, Math.min(1, chunk.similarity_score));
    const match = matchScore(profile, chunk);
    return {
      ...chunk,
      final_score: relevance + alpha * match,
    };
  });

  reranked.sort((a, b) => b.final_score - a.final_score);
  return reranked;
}
