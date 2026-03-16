import { HfInference } from "@huggingface/inference";

const HF_MODEL = "sentence-transformers/all-MiniLM-L6-v2";

let hf: HfInference | null = null;
function getClient() {
  if (!hf) {
    const token = process.env.HF_TOKEN;
    if (!token) throw new Error("HF_TOKEN not set");
    hf = new HfInference(token);
  }
  return hf;
}

export async function embedQuery(text: string): Promise<number[]> {
  const client = getClient();

  const result = await client.featureExtraction({
    model: HF_MODEL,
    inputs: text,
  });

  // sentence-transformers returns number[] for single string input
  if (Array.isArray(result) && typeof result[0] === "number") {
    return result as number[];
  }
  // Some models return number[][] for single input
  if (Array.isArray(result) && Array.isArray(result[0])) {
    const nested = result[0];
    if (typeof nested[0] === "number") {
      return nested as number[];
    }
    // Token-level embeddings: mean pool
    const dim = (nested[0] as number[]).length;
    const mean = new Array(dim).fill(0);
    for (const tok of nested as number[][]) {
      for (let i = 0; i < dim; i++) mean[i] += tok[i];
    }
    for (let i = 0; i < dim; i++) mean[i] /= nested.length;
    return mean;
  }

  throw new Error("Unexpected embedding format from HF API");
}
