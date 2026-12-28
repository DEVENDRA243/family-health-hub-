export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
};

interface VercelRequestLike {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
}

interface VercelResponseLike {
  status: (code: number) => VercelResponseLike;
  json: (body: unknown) => void;
}

export default async function handler(req: VercelRequestLike, res: VercelResponseLike) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: { message: "Method Not Allowed" } });
  }

  // Support both standard env and Vite env syntax just in case
  const apiKey = process.env.VITE_OPENROUTER_API_KEY || process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: { message: "AI key not set (OPENROUTER_API_KEY is not configured)." } });
  }

  try {
    const refererHeader = req.headers.referer;
    const referer = Array.isArray(refererHeader) ? refererHeader[0] : refererHeader;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
        "HTTP-Referer": referer || "https://family-health-hub.vercel.app",
        "X-Title": "FamilyHealth Hub"
      },
      body: JSON.stringify(req.body)
    });

    const data = await response.json();
    return res.status(response.status).json(data);
  } catch (error: unknown) {
    console.error("OpenRouter API Error:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return res.status(500).json({ error: { message: `Backend error: ${message}` } });
  }
}
