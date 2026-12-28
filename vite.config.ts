import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

const MAX_DEV_BODY_BYTES = 10 * 1024 * 1024;

interface DevAiRequestBody {
  prompt?: string;
  fileBase64?: string;
  mimeType?: string;
  [key: string]: unknown;
}

interface GeminiUpstreamResponse {
  error?: { message?: string };
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
}

function readDevJsonBody(req: NodeJS.ReadableStream): Promise<DevAiRequestBody> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;
    req.on("data", (chunk: Buffer) => {
      total += chunk.length;
      if (total > MAX_DEV_BODY_BYTES) {
        reject(new Error("Request body exceeds 10MB limit."));
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

function devAiProxyPlugin(mode: string): Plugin {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    name: "dev-ai-proxy",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url !== "/api/gemini" && req.url !== "/api/openrouter") {
          return next();
        }
        if (req.method !== "POST") {
          res.statusCode = 405;
          res.setHeader("Content-Type", "application/json");
          return res.end(JSON.stringify({ error: { message: "Method Not Allowed" } }));
        }

        try {
          const body = await readDevJsonBody(req);

          if (req.url === "/api/gemini") {
            const apiKey = env.GEMINI_API_KEY || env.VITE_GEMINI_API_KEY;
            if (!apiKey) {
              res.statusCode = 500;
              res.setHeader("Content-Type", "application/json");
              return res.end(JSON.stringify({ error: { message: "AI key not set (GEMINI_API_KEY is not configured)." } }));
            }
            const parts: Array<Record<string, unknown>> = [{ text: body.prompt || "" }];
            if (body.fileBase64 && body.mimeType) {
              parts.push({ inline_data: { mime_type: body.mimeType, data: body.fileBase64 } });
            }
            const upstream = await fetch(
              `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${encodeURIComponent(apiKey)}`,
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ contents: [{ parts }] }),
              }
            );
            const data = (await upstream.json()) as GeminiUpstreamResponse;
            res.setHeader("Content-Type", "application/json");
            if (!upstream.ok) {
              res.statusCode = upstream.status;
              return res.end(JSON.stringify({ error: { message: data?.error?.message || `Gemini error (${upstream.status})` } }));
            }
            const text = data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text || "").join("").trim() || "";
            res.statusCode = 200;
            return res.end(JSON.stringify({ text }));
          }

          const openRouterKey = env.OPENROUTER_API_KEY || env.VITE_OPENROUTER_API_KEY;
          if (!openRouterKey) {
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json");
            return res.end(JSON.stringify({ error: { message: "AI key not set (OPENROUTER_API_KEY is not configured)." } }));
          }
          const upstream = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${openRouterKey}`,
              "HTTP-Referer": (req.headers.referer as string) || "http://localhost:8080",
              "X-Title": "FamilyHealth Hub",
            },
            body: JSON.stringify(body),
          });
          const text = await upstream.text();
          res.statusCode = upstream.status;
          res.setHeader("Content-Type", upstream.headers.get("content-type") || "application/json");
          return res.end(text);
        } catch (err: unknown) {
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json");
          const message = err instanceof Error ? err.message : "Dev AI proxy error";
          return res.end(JSON.stringify({ error: { message } }));
        }
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  preview: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), devAiProxyPlugin(mode)].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "next/image": path.resolve(__dirname, "./src/lib/next-image.tsx"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime"],
  },
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom", "react-router-dom"],
          "vendor-query-supabase": ["@tanstack/react-query", "@supabase/supabase-js"],
          "vendor-motion": ["framer-motion", "motion"],
          "vendor-icons": ["lucide-react"],
        },
      },
    },
  },
}));
