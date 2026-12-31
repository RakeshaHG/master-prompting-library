import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const FAST_FREE_TIER_MODEL = process.env.GEMINI_FAST_MODEL?.trim() || 'gemini-3.5-flash-lite';
const DEEP_FREE_TIER_MODEL = process.env.GEMINI_DEEP_MODEL?.trim() || 'gemini-helium';
const ALLOWED_THINKING_LEVELS = new Set(['minimal', 'low', 'medium', 'high'] as const);
type AllowedThinkingLevel = 'minimal' | 'low' | 'medium' | 'high';

let cachedClient: { key: string; ai: GoogleGenAI } | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  if (cachedClient && cachedClient.key === apiKey) {
    return cachedClient.ai;
  }
  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
  cachedClient = { key: apiKey, ai };
  return ai;
}

function normalizeThinkingLevel(value: unknown): AllowedThinkingLevel {
  if (typeof value === 'string' && ALLOWED_THINKING_LEVELS.has(value as AllowedThinkingLevel)) {
    return value as AllowedThinkingLevel;
  }
  return 'minimal';
}

function selectFreeTierModel(level: AllowedThinkingLevel): string {
  // Both models are free-tier eligible; Flash Lite has zero thinking latency on minimal (~1.5-2s).
  return level === 'minimal' || level === 'low' ? FAST_FREE_TIER_MODEL : DEEP_FREE_TIER_MODEL;
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err || 'Unknown Gemini API error');
  const lower = raw.toLowerCase();

  if (lower.includes('api_key_invalid') || lower.includes('permission_denied') || lower.includes('403')) {
    return {
      status: 403,
      message:
        'Gemini API key was rejected or lacks permission. Please verify your GEMINI_API_KEY in Settings > Secrets.',
    };
  }

  if (lower.includes('resource_exhausted') || lower.includes('429') || lower.includes('quota')) {
    return {
      status: 429,
      message:
        'Free-tier Gemini rate or daily quota limit reached (429). You were not charged—wait a moment and retry, or check your key in Settings > Secrets.',
    };
  }

  return {
    status: 502,
    message: raw || 'Gemini request failed. Please retry in a moment.',
  };
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      fastModel: FAST_FREE_TIER_MODEL,
      deepModel: DEEP_FREE_TIER_MODEL,
      configured: Boolean(process.env.GEMINI_API_KEY?.trim()),
    });
  });

  app.post('/api/gemini/run', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured on the server. Add a free-tier Gemini API key in Settings > Secrets to enable live runs.',
      });
      return;
    }

    const { prompt, systemInstruction, thinkingLevel } = req.body ?? {};
    if (typeof prompt !== 'string' || !prompt.trim()) {
      res.status(400).json({ error: 'A non-empty prompt string is required.' });
      return;
    }

    const cleanPrompt = prompt.trim();
    const cleanSystem =
      typeof systemInstruction === 'string' && systemInstruction.trim()
        ? systemInstruction.trim()
        : undefined;
    const level = normalizeThinkingLevel(thinkingLevel);
    const targetModel = selectFreeTierModel(level);

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    const writeSse = (payload: Record<string, unknown>) => {
      if (!res.writableEnded) {
        res.write(`data: ${JSON.stringify(payload)}\n\n`);
      }
    };

    let closed = false;
    res.on('close', () => {
      if (!res.writableEnded) {
        closed = true;
      }
    });

    try {
      writeSse({ type: 'status', phase: 'connecting', model: targetModel });

      const stream = await ai.interactions.create({
        model: targetModel,
        input: cleanPrompt,
        ...(cleanSystem ? { system_instruction: cleanSystem } : {}),
        generation_config: {
          thinking_level: level,
        },
        stream: true,
        store: false,
      });

      for await (const event of stream) {
        if (closed) break;

        if (event.event_type === 'step.start' && event.step?.type === 'thought') {
          writeSse({ type: 'status', phase: 'thinking' });
        } else if (event.event_type === 'step.start' && event.step?.type === 'model_output') {
          writeSse({ type: 'status', phase: 'writing' });
        } else if (
          event.event_type === 'step.delta' &&
          event.delta &&
          event.delta.type === 'text' &&
          typeof event.delta.text === 'string' &&
          event.delta.text.length > 0
        ) {
          writeSse({ type: 'delta', text: event.delta.text });
        }
      }

      if (!closed) {
        writeSse({ type: 'done', model: targetModel });
      }
      res.end();
    } catch (err) {
      const { message } = formatGeminiError(err);
      writeSse({ type: 'error', error: message });
      res.end();
    }
  });

  app.post('/api/gemini/refine', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured on the server. Add a free-tier Gemini API key in Settings > Secrets to use Audit & Refine.',
      });
      return;
    }

    const { prompt, frameworkTitle, whenToUse } = req.body ?? {};
    if (typeof prompt !== 'string' || !prompt.trim()) {
      res.status(400).json({ error: 'A non-empty prompt string is required.' });
      return;
    }

    const titleCtx = typeof frameworkTitle === 'string' ? frameworkTitle.trim() : 'Prompt Framework';
    const goalCtx = typeof whenToUse === 'string' ? whenToUse.trim() : '';

    try {
      const interaction = await ai.interactions.create({
        model: FAST_FREE_TIER_MODEL,
        system_instruction:
          'You are a senior prompt engineer auditing a user prompt. Be concrete, concise, and practical. Preserve any unfilled [PLACEHOLDER] tokens verbatim so the user can still fill them in.',
        input: [
          `Framework: ${titleCtx}`,
          goalCtx ? `Intended Use: ${goalCtx}` : '',
          '',
          'Current Prompt to Audit & Refine:',
          '"""',
          prompt.trim(),
          '"""',
          '',
          'Return a strict JSON audit identifying strengths, concrete gaps or ambiguities, and an improved drop-in refinedPrompt.',
        ]
          .filter(Boolean)
          .join('\n'),
        generation_config: {
          thinking_level: 'minimal',
        },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              summary: {
                type: 'string',
                description: 'One-to-two sentence executive diagnosis of the prompt quality.',
              },
              strengths: {
                type: 'array',
                items: { type: 'string' },
                description: '2 to 4 specific things the prompt already does well.',
              },
              gaps: {
                type: 'array',
                items: { type: 'string' },
                description: '2 to 4 concrete ambiguities, missing constraints, or structural weaknesses.',
              },
              refinedPrompt: {
                type: 'string',
                description:
                  'Upgraded, ready-to-use version of the prompt preserving any unfilled [PLACEHOLDER] tokens.',
              },
            },
            required: ['summary', 'strengths', 'gaps', 'refinedPrompt'],
          },
        },
      });

      const rawJson = interaction.output_text?.trim();
      if (!rawJson) {
        res.status(502).json({ error: 'Gemini returned an empty audit payload. Please retry.' });
        return;
      }

      const parsed = JSON.parse(rawJson) as {
        summary?: string;
        strengths?: string[];
        gaps?: string[];
        refinedPrompt?: string;
      };

      res.json({
        summary: parsed.summary || 'Prompt reviewed and tightened for clarity and output control.',
        strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [],
        gaps: Array.isArray(parsed.gaps) ? parsed.gaps : [],
        refinedPrompt: parsed.refinedPrompt || prompt.trim(),
        model: FAST_FREE_TIER_MODEL,
      });
    } catch (err) {
      const { status, message } = formatGeminiError(err);
      res.status(status).json({ error: message });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
      },
      appType: 'spa',
    });

    // Vite 8 still serves /@vite/client with a WebSocket attempt when hmr/ws are false in middlewareMode.
    // Serve a lightweight no-WebSocket client module that preserves CSS injection and import.meta.hot APIs.
    app.get('/@vite/client', (_req, res) => {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      res.send(`
const sheetsMap = new Map();
export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    document.head.appendChild(style);
    sheetsMap.set(id, style);
  } else {
    style.textContent = content;
  }
}
export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    document.head.removeChild(style);
    sheetsMap.delete(id);
  }
}
export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
}
export function injectQuery(url) {
  return url;
}
export class ErrorOverlay extends HTMLElement {}
`);
    });

    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Master Prompting Library server listening on http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
