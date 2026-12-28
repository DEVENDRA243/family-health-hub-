export const OPENROUTER_VISION_MODELS = [
  "~google/gemini-flash-latest",
  "google/gemini-2.5-flash-lite",
  "google/gemma-4-31b-it:free",
] as const;

async function postOpenRouter(body: Record<string, unknown>) {
  const res = await fetch("/api/openrouter", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (res.status === 429) {
    throw new Error("Too many requests. Please wait a minute and try again.");
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const err = new Error(data?.error?.message || `Server returned ${res.status}`) as Error & { status?: number };
    err.status = res.status;
    throw err;
  }
  if (data?.error) {
    throw new Error(data.error.message || "AI request failed.");
  }
  return data;
}

/**
 * Calls the server-side OpenRouter proxy (/api/openrouter) with automatic model fallbacks.
 */
export async function callOpenRouter(body: Record<string, unknown>) {
  const requestBody =
    body.model || body.models
      ? body
      : { ...body, models: [...OPENROUTER_VISION_MODELS] };

  try {
    return await postOpenRouter(requestBody);
  } catch (err) {
    const status = (err as { status?: number })?.status;
    // Fallback to free vision model directly if paid routing/alias fails (e.g. 400/402/404)
    if (!body.model && (status === 400 || status === 402 || status === 404)) {
      return await postOpenRouter({ ...body, model: "google/gemma-4-31b-it:free" });
    }
    throw err;
  }
}

async function callGeminiProxy(payload: { fileBase64?: string; mimeType?: string; prompt: string }) {
  const res = await fetch("/api/gemini", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(data?.error?.message || `Gemini proxy error (${res.status})`);
  }
  const text = (data?.text as string) || "";
  if (!text.trim()) {
    throw new Error("Gemini returned an empty response.");
  }
  return text;
}

/**
 * Runs multimodal (image/PDF + prompt) analysis via Gemini first, falling back to OpenRouter automatically.
 */
export async function analyzeMediaWithFallback({
  fileBase64,
  mimeType,
  prompt,
  maxTokens = 1024,
}: {
  fileBase64: string;
  mimeType: string;
  prompt: string;
  maxTokens?: number;
}) {
  try {
    return await callGeminiProxy({ fileBase64, mimeType, prompt });
  } catch (geminiError) {
    console.warn("Gemini failed or not configured, falling back to OpenRouter:", geminiError);
    const data = await callOpenRouter({
      max_tokens: maxTokens,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image_url",
              image_url: {
                url: `data:${mimeType};base64,${fileBase64}`,
              },
            },
            {
              type: "text",
              text: prompt,
            },
          ],
        },
      ],
    });
    return (data.choices?.[0]?.message?.content as string) || "";
  }
}

export async function analyzeMedicalReport(fileBase64: string, mimeType: string) {
  const prompt = `You are a medical assistant. Analyze this medical report and provide:
   - Overall health status (1 line)
   - Key findings (bullet points, simple language)
   - Any abnormal values explained simply
   - Recommended next steps
   Add a disclaimer: This is AI-generated, not medical advice.`;

  return analyzeMediaWithFallback({ fileBase64, mimeType, prompt });
}

/**
 * Analyzes a voice transcript against a family health snapshot and returns a natural voice response.
 */
export async function processVoiceCommand(transcript: string, snapshot: unknown) {
  const prompt = `You are a helpful family health assistant. 
    User Question: "${transcript}"
    Current Context: ${JSON.stringify(snapshot)}
    Answer concisely in 1-2 sentences. Use the data provided.`;

  try {
    return await callGeminiProxy({ prompt });
  } catch {
    try {
      const data = await callOpenRouter({
        max_tokens: 256,
        messages: [{ role: "user", content: prompt }],
      });
      const text = ((data.choices?.[0]?.message?.content as string) || "").trim();
      return text || "I understood that, but couldn't generate a response.";
    } catch (error) {
      console.error("AI Voice Error:", error);
      return "I'm having trouble processing that right now.";
    }
  }
}

/**
 * Helper to convert a Blob/File to base64 string
 */
export async function fileToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const base64Data = base64String.split(",")[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
