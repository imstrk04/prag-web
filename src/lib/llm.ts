import Groq from "groq-sdk";

type LLMProvider = "groq" | "ollama";

const groqClient = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function generateWithGroq(
  prompt: string,
  model?: string
): Promise<string> {
  const completion = await groqClient.chat.completions.create({
    model: model || process.env.LLM_MODEL || "llama-3.3-70b-versatile",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
    max_tokens: 1024,
  });
  return completion.choices[0]?.message?.content || "No response generated.";
}

async function generateWithOllama(
  prompt: string,
  model?: string
): Promise<string> {
  const baseUrl = process.env.OLLAMA_BASE_URL || "http://localhost:11434";
  const res = await fetch(`${baseUrl}/api/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: model || "llama3.1:latest",
      prompt,
      stream: false,
    }),
  });
  if (!res.ok) throw new Error(`Ollama error: ${res.status}`);
  const data = await res.json();
  return data.response || "No response generated.";
}

export async function generateResponse(
  prompt: string,
  options?: { provider?: LLMProvider; model?: string }
): Promise<string> {
  const provider =
    options?.provider ||
    (process.env.LLM_PROVIDER as LLMProvider) ||
    "groq";

  switch (provider) {
    case "groq":
      return generateWithGroq(prompt, options?.model);
    case "ollama":
      return generateWithOllama(prompt, options?.model);
    default:
      return generateWithGroq(prompt, options?.model);
  }
}
