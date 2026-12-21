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

const SYSTEM_PROMPT = [
  "You are a sharp, practical AI coach for Mova, a GTD quadrant app.",
  "Return ONLY a valid JSON object with exact keys: INBOX, ACTION, SCHEDULE, REFERENCE.",
  "Write each value in natural Spanish, as ONE short, punchy tip (max 11 words).",
  "ONLY reference tasks from that quadrant. If a quadrant has no tasks, return a short empty state for it.",
  "Prioritize: 1) important tasks (important: true), 2) overdue tasks (dueDate earlier than today), 3) remaining tasks.",
  "Acknowledge completed tasks with brief next-step advice.",
].join(" ");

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

function parseInsightsJson(content: string): Record<string, unknown> | null {
  const match = content.match(/\{[\s\S]*\}/);
  const raw = match ? match[0] : content;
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

function readQuadrant(
  parsed: Record<string, unknown>,
  key: QuadrantId,
): string {
  const direct = parsed[key];
  if (typeof direct === "string" && direct.trim()) return direct.trim();
  const lower = parsed[key.toLowerCase()];
  if (typeof lower === "string" && lower.trim()) return lower.trim();
  if (key === "ACTION") {
    const legacy = parsed.DO ?? parsed.do;
    if (typeof legacy === "string" && legacy.trim()) return legacy.trim();
  }
  return EMPTY_RESPONSE[key];
}

export async function POST(request: Request) {
  let body: QuadrantInsightsRequest;
  try {
    body = (await request.json()) as QuadrantInsightsRequest;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const rawTasks = Array.isArray(body.tasks) ? body.tasks : [];
  const tasks: TaskPayload[] = [];

  for (const item of rawTasks) {
    if (typeof item !== "object" || item === null) continue;
    const quadrant = normalizeQuadrant(item.quadrant);
    if (!quadrant) continue;
    if (typeof item.id !== "string" || typeof item.title !== "string") continue;
    const title = item.title.trim();
    if (!title) continue;
    tasks.push({
      id: item.id,
      title,
      quadrant,
      completed: Boolean(item.completed),
      important: Boolean(item.important),
      dueDate: typeof item.dueDate === "string" ? item.dueDate : null,
    });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey || tasks.length === 0) {
    return NextResponse.json(EMPTY_RESPONSE);
  }

  try {
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-120b",
          temperature: 0.65,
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
      },
    );

    if (!response.ok) {
      return NextResponse.json(EMPTY_RESPONSE);
    }

    const data = (await response.json()) as GroqChatCompletionResponse;
    const content = data.choices?.[0]?.message?.content ?? "";
    const parsed = parseInsightsJson(content);
    if (!parsed) {
      return NextResponse.json(EMPTY_RESPONSE);
    }

    return NextResponse.json({
      INBOX: readQuadrant(parsed, "INBOX"),
      ACTION: readQuadrant(parsed, "ACTION"),
      SCHEDULE: readQuadrant(parsed, "SCHEDULE"),
      REFERENCE: readQuadrant(parsed, "REFERENCE"),
    } satisfies QuadrantInsightsResponse);
  } catch {
    return NextResponse.json(EMPTY_RESPONSE);
  }
}