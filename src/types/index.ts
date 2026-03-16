export interface LearnerProfile {
  prefers_low_complexity: number;
  overloaded_by_jargon: number;
  prefers_concrete: number;
  benefits_from_step_by_step: number;
}

export interface CorpusChunk {
  id: number;
  chunk_text: string;
  embedding: number[];
  complexity_score: number;
  jargon_density: number;
  concreteness_score: number;
  novel_term_count: number;
  symbol_density: number;
  passive_voice: number;
  structure_tag: string;
  discourse_role: string;
  style_tag: string;
}

export interface RetrievedChunk {
  id: number;
  chunk_text: string;
  similarity_score: number;
  complexity_score: number;
  jargon_density: number;
  concreteness_score: number;
  style_tag: string;
}

export interface RerankedChunk extends RetrievedChunk {
  final_score: number;
}

export interface QueryResponse {
  initialRetrieval: RetrievedChunk[];
  standardRAG: {
    context: string;
    answer: string;
    chunks: RetrievedChunk[];
  };
  prag: {
    context: string;
    answer: string;
    chunks: RerankedChunk[];
    alpha: number;
  };
}
