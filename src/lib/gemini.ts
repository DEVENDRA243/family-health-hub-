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

export async function analyzeMedicalReport(fileBase64: string, mimeType: string) {
  const prompt = `You are a medical assistant. Analyze this medical report and provide:
   - Overall health status (1 line)
   - Key findings (bullet points, simple language)
   - Any abnormal values explained simply
   - Recommended next steps
   Add a disclaimer: This is AI-generated, not medical advice.`;

  const res = await fetch("/api/gemini", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fileBase64, mimeType, prompt }),
  });

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(data?.error?.message || `Gemini proxy error (${res.status})`);
  }
  return (data?.text as string) || "";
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
    const res = await fetch("/api/gemini", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });
    if (!res.ok) {
      return "I'm having trouble processing that right now.";
    }
    const data = await res.json();
    const text = (data?.text || "").trim();
    return text || "I understood that, but couldn't generate a response.";
  } catch (error) {
    console.error("Gemini Voice Error:", error);
    return "I'm having trouble processing that right now.";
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
