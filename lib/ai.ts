export type ChatRole = "user" | "assistant";
export type ChatMessage = { role: ChatRole; content: string };

export type ImageInput = { mime: string; data: string };

export type AiResult =
  | { ok: true; text: string }
  | { ok: false; code: "unconfigured" | "error"; message: string };

type GenerateArgs = {
  system: string;
  messages: ChatMessage[];
  image?: ImageInput;
};

export function isConfigured(): boolean {
  return Boolean(
    process.env.GEMINI_API_KEY?.trim() ||
      process.env.OPENROUTER_API_KEY?.trim() ||
      process.env.OPENAI_API_KEY?.trim()
  );
}

// Order matters: tried in sequence inside one shared 55s budget. The three
// models verified live come first. gemini-flash-latest burned ~49s on a 503
// ("high demand") in testing, so it goes last: if traffic reaches it, the
// budget left is small, and a slow 503 there cannot starve the working ones.
// An explicit GEMINI_MODEL env var still overrides this list entirely.
const GEMINI_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-3.5-flash",
  "gemini-3.1-flash-lite",
  "gemini-flash-latest",
];

function geminiModels(): string[] {
  return process.env.GEMINI_MODEL ? [process.env.GEMINI_MODEL] : GEMINI_MODELS;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * User-facing error text. Raw provider messages (status codes, model names,
 * upstream JSON) are logged server-side only and never sent to the client.
 */
export const AI_USER_ERROR =
  "Le prof IA est momentanément indisponible. Réessaie dans un instant.";
export const AI_UNCONFIGURED_ERROR =
  "Le prof IA n'est pas encore activé sur ce serveur.";

/** Log the real provider failure on the server. Never throws. */
function logProviderError(where: string, detail: string): void {
  try {
    console.error(`[ai] ${where}: ${detail.slice(0, 400)}`);
  } catch {
    /* logging must never break the request path */
  }
}

/** Statuses worth a short retry: busy model (503) or rate limit (429). */
function isTransient(status: number): boolean {
  return status === 429 || status === 503;
}

/**
 * Total retry budget for one generate() call. The API routes allow 60 s
 * (maxDuration). We stop trying new attempts after ~55 s so the route still
 * has time to send its response. Each attempt gets only the remaining time.
 */
const AI_TOTAL_BUDGET_MS = 55_000;
const AI_MIN_ATTEMPT_MS = 4_000;

function remainingBudget(startedAt: number): number {
  return AI_TOTAL_BUDGET_MS - (Date.now() - startedAt);
}

async function gemini({
  system,
  messages,
  image,
}: GenerateArgs): Promise<AiResult> {
  const key = (process.env.GEMINI_API_KEY || "").trim();
  const models = geminiModels();
  const startedAt = Date.now();

  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  if (image && contents.length) {
    const last = contents[contents.length - 1];
    last.parts.push({
      // @ts-expect-error - inlineData is valid Gemini payload, parts are loosely typed here
      inlineData: { mimeType: image.mime, data: image.data },
    });
  }

  let lastError: AiResult = { ok: false, code: "error", message: AI_USER_ERROR };
  for (const model of models) {
    for (let attempt = 0; attempt < 2; attempt++) {
      // Stop starting attempts that cannot finish inside the 60 s route limit.
      const budgetLeft = remainingBudget(startedAt);
      if (budgetLeft < AI_MIN_ATTEMPT_MS) break;
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), Math.max(budgetLeft, 1000));
        const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,
        {
          method: "POST",
          signal: controller.signal,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: system }] },
            contents,
            generationConfig: {
              temperature: 0.6,
              maxOutputTokens: 1800,
              topP: 0.95,
            },
            safetySettings: [
              { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_ONLY_HIGH" },
              { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_ONLY_HIGH" },
              { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_ONLY_HIGH" },
              { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_ONLY_HIGH" },
            ],
          }),
        }
      );
        clearTimeout(timeout);

        if (!res.ok) {
          const detail = await res.text().catch(() => "");
          logProviderError("gemini", `${model} HTTP ${res.status}: ${detail}`);
          lastError = { ok: false, code: "error", message: AI_USER_ERROR };
          // Bad request / auth will not succeed on retry or another model.
          if ([400, 401, 403].includes(res.status)) return lastError;
          // Busy (503) or rate-limited (429): one short retry on this model,
          // then move on to the next model in the list.
          if (isTransient(res.status) && attempt === 0) {
            // Retry only if the pause and the next attempt fit the budget.
            if (remainingBudget(startedAt) > AI_MIN_ATTEMPT_MS + 1500) {
              await sleep(1500);
              continue;
            }
          }
          break;
        }

      const json = (await res.json()) as {
        candidates?: {
          content?: { parts?: { text?: string }[] };
          finishReason?: string;
        }[];
        promptFeedback?: { blockReason?: string };
      };

      const text = json.candidates?.[0]?.content?.parts
        ?.map((p) => p.text ?? "")
        .join("")
        .trim();

      if (!text) {
        logProviderError(
          "gemini",
          `${model} empty response${json.promptFeedback?.blockReason ? ` (blocked: ${json.promptFeedback.blockReason})` : ""}`
        );
        lastError = { ok: false, code: "error", message: AI_USER_ERROR };
        continue;
      }

      return { ok: true, text };
      } catch (error) {
        logProviderError(
          "gemini",
          `${model} ${error instanceof Error ? error.message : String(error)}`
        );
        lastError = { ok: false, code: "error", message: AI_USER_ERROR };
      }
    }
  }

  return lastError;
}

async function openRouter({
  system,
  messages,
}: GenerateArgs): Promise<AiResult> {
  const key = process.env.OPENROUTER_API_KEY!;
  const model =
    process.env.OPENROUTER_MODEL || "meta-llama/llama-3.3-70b-instruct:free";

  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      "X-Title": "9raya+",
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "system", content: system }, ...messages],
      temperature: 0.6,
      max_tokens: 2000,
    }),
  });

  if (!res.ok) {
    logProviderError("openrouter", `${model} HTTP ${res.status}: ${(await res.text().catch(() => ""))}`);
    return { ok: false, code: "error", message: AI_USER_ERROR };
  }

  const json = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const text = json.choices?.[0]?.message?.content?.trim();
  if (!text) return { ok: false, code: "error", message: AI_USER_ERROR };
  return { ok: true, text };
}

async function openAiCompatible({
  system,
  messages,
  image,
}: GenerateArgs): Promise<AiResult> {
  const key = process.env.OPENAI_API_KEY!;
  const base = (process.env.OPENAI_BASE_URL || "https://freebuff.com/api/v1/paid").replace(
    /\/$/,
    ""
  );
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

  const payloadMessages: unknown[] = [
    { role: "system", content: system },
    ...messages.map((m) => ({ role: m.role, content: m.content })),
  ];

  if (image && messages.length) {
    const last = payloadMessages[payloadMessages.length - 1] as {
      role: string;
      content: unknown;
    };
    last.content = [
      { type: "text", text: messages[messages.length - 1].content },
      {
        type: "image_url",
        image_url: { url: `data:${image.mime};base64,${image.data}` },
      },
    ];
  }

  const res = await fetch(`${base}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      messages: payloadMessages,
      temperature: 0.6,
      max_tokens: 2000,
    }),
  });

  if (!res.ok) {
    logProviderError("openai-compat", `${model} HTTP ${res.status}: ${(await res.text().catch(() => ""))}`);
    return { ok: false, code: "error", message: AI_USER_ERROR };
  }

  const json = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const text = json.choices?.[0]?.message?.content?.trim();
  if (!text) return { ok: false, code: "error", message: AI_USER_ERROR };
  return { ok: true, text };
}

export async function generate(args: GenerateArgs): Promise<AiResult> {
  if (!isConfigured()) {
    return { ok: false, code: "unconfigured", message: AI_UNCONFIGURED_ERROR };
  }
  const startedAt = Date.now();

  const attempts: (() => Promise<AiResult>)[] = [];
  if (process.env.GEMINI_API_KEY) attempts.push(() => gemini(args));
  if (process.env.OPENROUTER_API_KEY) attempts.push(() => openRouter(args));
  if (process.env.OPENAI_API_KEY) attempts.push(() => openAiCompatible(args));

  let lastError: AiResult | null = null;
  for (const attempt of attempts) {
    // A slow provider must not starve the others or break the 60 s limit.
    if (remainingBudget(startedAt) < AI_MIN_ATTEMPT_MS) break;
    try {
      const result = await attempt();
      if (result.ok) return result;
      lastError = result;
    } catch (error) {
      logProviderError(
        "generate",
        error instanceof Error ? error.message : String(error)
      );
      lastError = { ok: false, code: "error", message: AI_USER_ERROR };
    }
  }

  // Wrap whatever failed inside the providers with the safe user text.
  return (
    lastError ?? { ok: false, code: "error", message: AI_USER_ERROR }
  );
}

/* ------------------------------------------------------------------ */
/* Streaming                                                          */
/* ------------------------------------------------------------------ */

/** Read a server-sent-events body and yield each text delta. */
async function* readTextStream(
  response: Response,
  extract: (json: unknown) => string
): AsyncGenerator<string> {
  if (!response.body) return;
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  const parseEvent = (event: string): string => {
    let text = "";
    for (const line of event.split(/\r?\n/)) {
      if (!line.startsWith("data:")) continue;
      const data = line.slice(5).trim();
      if (!data || data === "[DONE]") continue;
      try {
        text += extract(JSON.parse(data));
      } catch {
        /* ignore malformed event */
      }
    }
    return text;
  };

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let index = buffer.search(/\r?\n\r?\n/);
    while (index >= 0) {
      const match = buffer.match(/\r?\n\r?\n/);
      const length = match ? match[0].length : 2;
      const event = buffer.slice(0, index);
      buffer = buffer.slice(index + length);
      const text = parseEvent(event);
      if (text) yield text;
      index = buffer.search(/\r?\n\r?\n/);
    }
  }
  const tail = parseEvent(buffer);
  if (tail) yield tail;
}

function geminiText(json: unknown): string {
  const data = json as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  return (
    data.candidates?.[0]?.content?.parts
      ?.map((part) => part.text ?? "")
      .join("") ?? ""
  );
}

function openAiText(json: unknown): string {
  const data = json as {
    choices?: { delta?: { content?: string }; message?: { content?: string } }[];
  };
  return data.choices?.[0]?.delta?.content ?? data.choices?.[0]?.message?.content ?? "";
}

async function* geminiStream({
  system,
  messages,
  image,
}: GenerateArgs): AsyncGenerator<string> {
  const key = (process.env.GEMINI_API_KEY || "").trim();
  const models = geminiModels();
  // Same 55s budget as generate(): the chat route allows 60s (maxDuration).
  const startedAt = Date.now();

  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));
  if (image && contents.length) {
    (contents[contents.length - 1].parts as unknown[]).push({
      inlineData: { mimeType: image.mime, data: image.data },
    });
  }

  let lastError = new Error("Aucun modèle Gemini disponible");
  for (const model of models) {
    // Do not start an attempt that cannot finish inside the route limit.
    const budgetLeft = remainingBudget(startedAt);
    if (budgetLeft < AI_MIN_ATTEMPT_MS) break;
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), Math.max(budgetLeft, 1000));
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${key}`,
        {
          method: "POST",
          signal: controller.signal,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: system }] },
            contents,
            generationConfig: {
              temperature: 0.55,
              maxOutputTokens: 1800,
              topP: 0.95,
            },
            safetySettings: [
              { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_ONLY_HIGH" },
              { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_ONLY_HIGH" },
              { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_ONLY_HIGH" },
              { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_ONLY_HIGH" },
            ],
          }),
        }
      );
      clearTimeout(timeout);
      if (!res.ok) {
        lastError = new Error(`Gemini ${res.status}`);
        if ([400, 401, 403].includes(res.status)) throw lastError;
        continue;
      }
      // Some models return HTTP 200 with an empty (or whitespace-only)
      // stream. Do not stop there: hold back the first chunk until a model
      // gives real text, then try the next model inside the same 55s budget.
      let yielded = false;
      const pending: string[] = [];
      for await (const chunk of readTextStream(res, geminiText)) {
        if (yielded) {
          yield chunk;
          continue;
        }
        pending.push(chunk);
        if (!chunk.trim()) continue;
        yielded = true;
        for (const buffered of pending) yield buffered;
        pending.length = 0;
      }
      if (yielded) return;
      logProviderError("gemini-stream", `${model} empty stream`);
      lastError = new Error("Gemini empty response");
      continue;
    } catch (error) {
      logProviderError(
        "gemini-stream",
        error instanceof Error ? error.message : String(error)
      );
      lastError = error instanceof Error ? error : new Error(String(error));
    }
  }
  throw lastError;
}

async function* openRouterStream({
  system,
  messages,
}: GenerateArgs): AsyncGenerator<string> {
  const key = process.env.OPENROUTER_API_KEY!;
  const model =
    process.env.OPENROUTER_MODEL || "meta-llama/llama-3.3-70b-instruct:free";
  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      "X-Title": "9raya+",
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "system", content: system }, ...messages],
      temperature: 0.55,
      max_tokens: 1800,
      stream: true,
    }),
  });
  if (!res.ok) throw new Error(`OpenRouter ${res.status}`);
  yield* readTextStream(res, openAiText);
}

async function* openAiStream({
  system,
  messages,
  image,
}: GenerateArgs): AsyncGenerator<string> {
  const key = process.env.OPENAI_API_KEY!;
  const base = (process.env.OPENAI_BASE_URL || "https://freebuff.com/api/v1/paid").replace(
    /\/$/,
    ""
  );
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

  const payloadMessages: unknown[] = [
    { role: "system", content: system },
    ...messages.map((m) => ({ role: m.role, content: m.content })),
  ];
  if (image && messages.length) {
    const last = payloadMessages[payloadMessages.length - 1] as {
      role: string;
      content: unknown;
    };
    last.content = [
      { type: "text", text: messages[messages.length - 1].content },
      {
        type: "image_url",
        image_url: { url: `data:${image.mime};base64,${image.data}` },
      },
    ];
  }

  const res = await fetch(`${base}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      messages: payloadMessages,
      temperature: 0.55,
      max_tokens: 1800,
      stream: true,
    }),
  });
  if (!res.ok) throw new Error(`API ${res.status}`);
  yield* readTextStream(res, openAiText);
}

/**
 * Stream a reply token by token. Tries every configured provider and falls
 * back to the whole-response `generate` when streaming is not available.
 */
export async function* streamGenerate(
  args: GenerateArgs
): AsyncGenerator<string> {
  if (!isConfigured()) throw new Error("unconfigured");
  const startedAt = Date.now();

  const attempts: (() => AsyncGenerator<string>)[] = [];
  if (process.env.GEMINI_API_KEY) attempts.push(() => geminiStream(args));
  if (process.env.OPENROUTER_API_KEY) attempts.push(() => openRouterStream(args));
  if (process.env.OPENAI_API_KEY) attempts.push(() => openAiStream(args));

  let lastError: Error | null = null;
  for (const attempt of attempts) {
    // One slow provider must not starve the others or the 60s route limit.
    if (remainingBudget(startedAt) < AI_MIN_ATTEMPT_MS) break;
    let sent = false;
    try {
      for await (const chunk of attempt()) {
        sent = true;
        yield chunk;
      }
      if (sent) return;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      if (sent) throw lastError;
    }
  }

  // Nothing streamed yet: plain generate() gets its own fresh 55s budget
  // (it is the last resort). If that also fails, surface only the safe text:
  // provider errors are logged, never sent to the user.
  const full = await generate(args);
  if (full.ok) {
    yield full.text;
    return;
  }
  logProviderError(
    "streamGenerate",
    lastError ? lastError.message : full.message
  );
  throw new Error(full.message);  // full.message is already the safe AI_USER_ERROR text
}
