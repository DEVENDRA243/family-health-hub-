export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
};

interface VercelRequestLike {
  method?: string;
  body?: {
    fileBase64?: string;
    mimeType?: string;
    prompt?: string;
  };
}

interface VercelResponseLike {
  status: (code: number) => VercelResponseLike;
  json: (body: unknown) => void;
}

export default async function handler(req: VercelRequestLike, res: VercelResponseLike) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: { message: 'Method Not Allowed' } });
  }

  const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: { message: 'AI key not set (GEMINI_API_KEY is not configured in server environment).' },
    });
  }

  try {
    const { fileBase64, mimeType, prompt } = req.body || {};
    const parts: Array<Record<string, unknown>> = [{ text: prompt || '' }];
    if (fileBase64 && mimeType) {
      parts.push({ inline_data: { mime_type: mimeType, data: fileBase64 } });
    }

    const upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts }] }),
      }
    );

    const data = await upstream.json();
    if (!upstream.ok) {
      return res.status(upstream.status).json({
        error: { message: data?.error?.message || `Gemini upstream error (${upstream.status})` },
      });
    }

    const text =
      data?.candidates?.[0]?.content?.parts
        ?.map((p: { text?: string }) => p.text || '')
        .join('')
        .trim() || '';
    return res.status(200).json({ text });
  } catch (error: unknown) {
    console.error('Gemini API Proxy Error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return res.status(500).json({
      error: { message: `Backend error: ${message}` },
    });
  }
}
