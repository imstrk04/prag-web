import { NextResponse } from "next/server";
import { getCorpus, getProfile } from "@/lib/data";
import { embedQuery } from "@/lib/embeddings";
import { searchCorpus } from "@/lib/vectorSearch";
import { rerank } from "@/lib/reranker";
import { generateResponse } from "@/lib/llm";
import type { QueryResponse } from "@/types";

export async function POST(request: Request) {
  try {
    const { query, participantId, alpha } = await request.json();

    if (!query || !participantId) {
      return NextResponse.json(
        { error: "query and participantId are required" },
        { status: 400 }
      );
    }

    const alphaVal = typeof alpha === "number" ? alpha : 0.5;

    // 1. Embed the query
    const queryEmbedding = await embedQuery(query);

    // 2. Search corpus
    const corpus = getCorpus();
    const retrieved = searchCorpus(queryEmbedding, corpus, 5);

    // 3. Standard RAG: top 3 by similarity
    const top3Standard = retrieved.slice(0, 3);
    const standardContext = top3Standard
      .map((c) => c.chunk_text)
      .join("\n\n");

    const standardPrompt = `Use the following context to answer the question concisely and clearly.
Context:
${standardContext}
Question: ${query}
Answer:`;

    // 4. PRAG: re-rank with profile then top 3
    const profile = getProfile(participantId);
    let pragAnswer: string;
    let pragContext: string;
    let pragChunks = retrieved.map((c) => ({ ...c, final_score: c.similarity_score }));

    if (!profile || alphaVal === 0) {
      pragContext = standardContext;
      pragAnswer = ""; // will be generated below
      pragChunks = top3Standard.map((c) => ({
        ...c,
        final_score: c.similarity_score,
      }));
    } else {
      const reranked = rerank(retrieved, profile, alphaVal);
      pragChunks = reranked.slice(0, 3);
      pragContext = pragChunks.map((c) => c.chunk_text).join("\n\n");
    }

    // 5. Generate both responses in parallel
    const pragPromptText = profile
      ? buildPragPrompt(query, pragContext, profile)
      : standardPrompt;

    const [standardAnswer, pragAnswerResult] = await Promise.all([
      generateResponse(standardPrompt),
      alphaVal === 0 && profile === null
        ? generateResponse(standardPrompt)
        : generateResponse(pragPromptText),
    ]);

    pragAnswer = pragAnswerResult;

    const response: QueryResponse = {
      initialRetrieval: retrieved,
      standardRAG: {
        context: standardContext,
        answer: standardAnswer,
        chunks: top3Standard,
      },
      prag: {
        context: pragContext,
        answer: alphaVal === 0 ? standardAnswer : pragAnswer,
        chunks: pragChunks,
        alpha: alphaVal,
      },
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Query error:", error);
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

function buildPragPrompt(
  query: string,
  context: string,
  profile: { prefers_low_complexity: number; overloaded_by_jargon: number; prefers_concrete: number; benefits_from_step_by_step: number }
): string {
  return `You are an assistant explaining information clearly to someone recovering from a neurological event.
Answer the question below using *only* the provided context.
**Crucially, adapt your language based on the Learner Profile:**

**Learner Profile:**
- Prefers Simpler Language (0=complex, 1=simple): ${profile.prefers_low_complexity.toFixed(2)}
- Dislikes Jargon (0=tolerates, 1=dislikes): ${profile.overloaded_by_jargon.toFixed(2)}
- Prefers Concrete Examples (0=abstract, 1=concrete): ${profile.prefers_concrete.toFixed(2)}
- Benefits from Steps (0=No, 1=Yes): ${profile.benefits_from_step_by_step.toFixed(1)}

**Your Task:**
1. Use simple words/short sentences if 'Prefers Simpler Language' > 0.5.
2. Avoid/explain technical terms if 'Dislikes Jargon' > 0.5.
3. Use concrete examples if 'Prefers Concrete Examples' > 0.5.
4. If 'Benefits from Steps' is 1.0, use numbered steps or sequences.
5. Keep the answer concise.

**Context:**
${context}

**Question:** ${query}

**Answer:**`;
}
