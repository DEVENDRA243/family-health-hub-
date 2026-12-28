import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, "dist");
const PORT = Number(process.env.PORT || 8080);
const MAX_API_BODY_BYTES = 10 * 1024 * 1024;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
};

const SECURITY_HEADERS = {
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(self), microphone=(self), geolocation=(self)",
};

function sendJson(res, status, payload) {
  res.writeHead(status, {
    ...SECURITY_HEADERS,
    "Content-Type": "application/json; charset=utf-8",
  });
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req) {
  const chunks = [];
  let totalBytes = 0;

  for await (const chunk of req) {
    totalBytes += chunk.length;
    if (totalBytes > MAX_API_BODY_BYTES) {
      const err = new Error("Request body exceeds 10MB limit.");
      err.statusCode = 413;
      throw err;
    }
    chunks.push(chunk);
  }

  const rawBody = Buffer.concat(chunks).toString("utf8");
  return rawBody ? JSON.parse(rawBody) : {};
}

async function handleGeminiProxy(req, res) {
  if (req.method !== "POST") {
    return sendJson(res, 405, { error: { message: "Method Not Allowed" } });
  }

  const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    return sendJson(res, 500, {
      error: { message: "AI key not set (GEMINI_API_KEY is not configured)." },
    });
  }

  try {
    const { fileBase64, mimeType, prompt } = await readJsonBody(req);
    const parts = [{ text: prompt || "" }];
    if (fileBase64 && mimeType) {
      parts.push({ inline_data: { mime_type: mimeType, data: fileBase64 } });
    }

    const upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts }] }),
      }
    );

    const data = await upstream.json();
    if (!upstream.ok) {
      return sendJson(res, upstream.status, {
        error: { message: data?.error?.message || `Gemini upstream error (${upstream.status})` },
      });
    }

    const text =
      data?.candidates?.[0]?.content?.parts
        ?.map((p) => p.text || "")
        .join("")
        .trim() || "";
    return sendJson(res, 200, { text });
  } catch (err) {
    console.error("Gemini proxy error:", err);
    return sendJson(res, err?.statusCode || 500, {
      error: { message: err instanceof Error ? err.message : "Internal Gemini proxy error" },
    });
  }
}

async function handleOpenRouterProxy(req, res) {
  if (req.method !== "POST") {
    return sendJson(res, 405, { error: { message: "Method Not Allowed" } });
  }

  const apiKey = process.env.OPENROUTER_API_KEY || process.env.VITE_OPENROUTER_API_KEY;
  if (!apiKey) {
    return sendJson(res, 500, {
      error: { message: "AI key not set (OPENROUTER_API_KEY is not configured)." },
    });
  }

  try {
    const parsedBody = await readJsonBody(req);

    const upstream = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        "HTTP-Referer": req.headers.referer || "http://localhost:8080",
        "X-Title": "FamilyHealth Hub",
      },
      body: JSON.stringify(parsedBody),
    });

    const data = await upstream.text();
    res.writeHead(upstream.status, {
      ...SECURITY_HEADERS,
      "Content-Type": upstream.headers.get("content-type") || "application/json; charset=utf-8",
    });
    res.end(data);
  } catch (err) {
    console.error("OpenRouter proxy error:", err);
    sendJson(res, 500, {
      error: { message: err instanceof Error ? err.message : "Internal proxy error" },
    });
  }
}

function serveFile(res, filePath, urlPath) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  const cacheControl = urlPath.startsWith("/assets/")
    ? "public, max-age=31536000, immutable"
    : "no-cache";

  res.writeHead(200, {
    ...SECURITY_HEADERS,
    "Content-Type": contentType,
    "Cache-Control": cacheControl,
  });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  const pathname = decodeURIComponent(reqUrl.pathname);

  if (pathname === "/healthz") {
    return sendJson(res, 200, { status: "ok" });
  }

  if (pathname === "/env-config.js") {
    const clientConfig = {
      VITE_SUPABASE_URL: process.env.VITE_SUPABASE_URL || "",
      VITE_SUPABASE_ANON_KEY: process.env.VITE_SUPABASE_ANON_KEY || "",
    };
    res.writeHead(200, {
      ...SECURITY_HEADERS,
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "no-store",
    });
    return res.end(`window.__ENV__ = ${JSON.stringify(clientConfig)};\n`);
  }

  if (pathname === "/api/openrouter") {
    return void handleOpenRouterProxy(req, res);
  }

  if (pathname === "/api/gemini") {
    return void handleGeminiProxy(req, res);
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    return sendJson(res, 405, { error: { message: "Method Not Allowed" } });
  }

  const candidate = path.resolve(DIST_DIR, "." + pathname);
  if (candidate.startsWith(DIST_DIR + path.sep) && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
    return serveFile(res, candidate, pathname);
  }

  const indexPath = path.join(DIST_DIR, "index.html");
  if (!fs.existsSync(indexPath)) {
    return sendJson(res, 500, { error: { message: "Built index.html not found." } });
  }

  return serveFile(res, indexPath, "/index.html");
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`FamilyHealth Hub listening on http://0.0.0.0:${PORT}`);
});
