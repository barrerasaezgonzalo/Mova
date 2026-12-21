import { NextResponse } from "next/server";

type QuadrantId = "INBOX" | "ACTION" | "SCHEDULE" | "REFERENCE";

interface RawTaskPayload {
  id?: unknown;
  title?: unknown;
  quadrant?: unknown;
  completed?: unknown;
  important?: unknown;
  dueDate?: unknown;
}

interface TaskPayload {
  id: string;
  title: string;
  quadrant: QuadrantId;
  completed: boolean;
  important: boolean;
  dueDate: string | null;
}

interface QuadrantInsightsRequest {
  tasks: RawTaskPayload[];
}

type QuadrantInsightsResponse = Record<QuadrantId, string>;

interface GroqChatCompletionResponse {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
}

const SYSTEM_PROMPT = `
Eres un asistente de productividad para MOVA.

Analiza las tareas recibidas y genera una recomendación breve para cada cuadrante.

Debes responder exclusivamente con un objeto JSON válido.
No uses Markdown ni bloques de código.

El JSON debe tener exactamente esta estructura:

{
  "INBOX": "Recomendación breve",
  "ACTION": "Recomendación breve",
  "SCHEDULE": "Recomendación breve",
  "REFERENCE": "Recomendación breve"
}

Cada recomendación debe tener máximo 11 palabras.
Si un cuadrante no tiene tareas, indica que está vacío.
Responde siempre en español.

"No uses expresiones como 'Ejecuta X tareas', 'Completa X tareas' o recomendaciones basadas únicamente en contar tareas.",
"Ofrece consejos concretos, naturales y personalizados según los títulos, fechas e importancia de las tareas.",
`;

const EMPTY_RESPONSE: QuadrantInsightsResponse = {
  INBOX: "Bandeja limpia.",
  ACTION: "Sin acción activa.",
  SCHEDULE: "Sin fechas.",
  REFERENCE: "Sin referencias.",
};

function normalizeQuadrant(value: unknown): QuadrantId | null {
  if (typeof value !== "string") return null;
  const upper = value.trim().toUpperCase();
  if (upper === "INBOX") return "INBOX";
  if (upper === "ACTION" || upper === "DO") return "ACTION";
  if (upper === "SCHEDULE") return "SCHEDULE";
  if (upper === "REFERENCE") return "REFERENCE";
  return null;
}

function normalizeTaskId(value: unknown): string | null {
  if (typeof value === "string" && value.trim()) return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return null;
}

function parseInsightsJson(content: string): Record<string, unknown> | null {
  const cleaned = content.replace(/```json|```/gi, "").trim();
  const match = cleaned.match(/\{[\s\S]*\}/);
  const raw = match ? match[0] : cleaned;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed === "object" && parsed !== null) {
      return parsed as Record<string, unknown>;
    }
    return null;
  } catch {
    return null;
  }
}

function readQuadrant(parsed: Record<string, unknown>, key: QuadrantId): string {
  const nested =
    typeof parsed.insights === "object" && parsed.insights !== null
      ? (parsed.insights as Record<string, unknown>)
      : parsed;

  const direct = nested[key];
  if (typeof direct === "string" && direct.trim()) return direct.trim();
  const lower = nested[key.toLowerCase()];
  if (typeof lower === "string" && lower.trim()) return lower.trim();
  if (key === "ACTION") {
    const legacy = nested.DO ?? nested.do;
    if (typeof legacy === "string" && legacy.trim()) return legacy.trim();
  }
  return EMPTY_RESPONSE[key];
}

export async function POST(request: Request) {
  let body: QuadrantInsightsRequest;
  try {
    body = (await request.json()) as QuadrantInsightsRequest;
    console.log("BODY RECEIVED:", body);
    console.log("RAW TASKS:", body.tasks);
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const rawTasks = Array.isArray(body.tasks) ? body.tasks : [];
  const tasks: TaskPayload[] = [];

  for (const item of rawTasks) {
    if (typeof item !== "object" || item === null) continue;
    const quadrant = normalizeQuadrant(item.quadrant);
    const id = normalizeTaskId(item.id);
    if (!quadrant || !id || typeof item.title !== "string") continue;
    const title = item.title.trim();
    if (!title) continue;
    tasks.push({
      id,
      title,
      quadrant,
      completed: Boolean(item.completed),
      important: Boolean(item.important),
      dueDate: typeof item.dueDate === "string" ? item.dueDate : null,
    });
  }
  if (tasks.length === 0) {
    return NextResponse.json(EMPTY_RESPONSE);
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Missing GROQ_API_KEY" }, { status: 500 });
  }

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "qwen/qwen3.8-27b",
        temperature: 0.6,
        max_tokens: 300,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          {
            role: "user",
            content: JSON.stringify({
              today: new Date().toISOString().slice(0, 10),
              tasks,
            }),
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error("GROQ ERROR:", response.status, errorBody);
      return NextResponse.json(
        { error: "Groq request failed", status: response.status, detail: errorBody.slice(0, 300) },
        { status: 502 },
      );
    }

    const data = (await response.json()) as GroqChatCompletionResponse;
    const content = data.choices?.[0]?.message?.content ?? "";
    const parsed = parseInsightsJson(content);
    if (!parsed) {
      return NextResponse.json(
        { error: "Invalid Groq JSON", detail: content.slice(0, 300) },
        { status: 502 },
      );
    }

    return NextResponse.json({
      INBOX: readQuadrant(parsed, "INBOX"),
      ACTION: readQuadrant(parsed, "ACTION"),
      SCHEDULE: readQuadrant(parsed, "SCHEDULE"),
      REFERENCE: readQuadrant(parsed, "REFERENCE"),
    } satisfies QuadrantInsightsResponse);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected error";
    return NextResponse.json({ error: "Unexpected error", detail: message }, { status: 502 });
  }
}