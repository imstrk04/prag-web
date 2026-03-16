import type { CorpusChunk, RetrievedChunk } from "@/types";

function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0,
    normA = 0,
    normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : dot / denom;
}

export function searchCorpus(
  queryEmbedding: number[],
  corpus: CorpusChunk[],
  topK: number = 5
): RetrievedChunk[] {
  const scored = corpus.map((chunk) => ({
    id: chunk.id,
    chunk_text: chunk.chunk_text,
    complexity_score: chunk.complexity_score,
    jargon_density: chunk.jargon_density,
    concreteness_score: chunk.concreteness_score,
    style_tag: chunk.style_tag,
    similarity_score: cosineSimilarity(queryEmbedding, chunk.embedding),
  }));

  scored.sort((a, b) => b.similarity_score - a.similarity_score);
  return scored.slice(0, topK);
}
