
import { GroqChatCompletionResponse, QuadrantInsightsRequest, TaskPayload } from "@/app/types";
import { NextResponse } from "next/server";
import { normalizeQuadrant, parseInsight } from "@/app/lib/ai";

export async function POST(request: Request) {
    let body: QuadrantInsightsRequest;
    try {
        body = (await request.json()) as QuadrantInsightsRequest;
    } catch {
        return NextResponse.json(
            { error: "Invalid JSON body" },
            { status: 400 }
        );
    }
    const quadrant = normalizeQuadrant(body.quadrant);

    const systemPrompt = `
Eres un asistente de productividad para MOVA.

Analiza exclusivamente las tareas del cuadrante ${quadrant}.

Ofrece una recomendación concreta, natural y personalizada
sobre las acciones que debería realizar el usuario.

Considera los títulos, fechas e importancia de las tareas.

No te limites a contar tareas.
No uses expresiones como "Ejecuta X tareas" o "Completa X tareas".

Responde exclusivamente con un objeto JSON válido:
{
    "insight": "Recomendación breve"
}

Máximo 9 palabras.
Responde siempre en español.
`;

    if (!quadrant) {
        return NextResponse.json(
            { error: "Invalid quadrant" },
            { status: 400 }
        );
    }
    const rawTasks = Array.isArray(body.tasks) ? body.tasks : [];
    const tasks: TaskPayload[] = [];
    for (const item of rawTasks) {
        if (typeof item !== "object" || item === null) continue;
        const taskQuadrant = normalizeQuadrant(item.quadrant);
        if (taskQuadrant !== quadrant) continue;
        if (typeof item.title !== "string") continue;
        const title = item.title.trim();
        if (!title) continue;
        tasks.push({
            id: typeof item.id === "string" ? item.id : "",
            title,
            quadrant: taskQuadrant,
            completed: Boolean(item.completed),
            important: Boolean(item.important),
            dueDate:
                typeof item.dueDate === "string"
                    ? item.dueDate
                    : null,
        });
    }
    if (tasks.length === 0) {
        return NextResponse.json({ insight: "" });
    }
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
        return NextResponse.json(
            { error: "Missing GROQ_API_KEY" },
            { status: 500 }
        );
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
                    model: "qwen/qwen3.8-27b",
                    temperature: 0.6,
                    max_tokens: 100,
                    response_format: {
                        type: "json_object",
                    },
                    messages: [
                        {
                            role: "system",
                            content: systemPrompt,
                        },
                        {
                            role: "user",
                            content: JSON.stringify({
                                today: new Date().toISOString().slice(0, 10),
                                tasks,
                            }),
                        },
                    ],
                }),
            }
        );

        if (!response.ok) {
            const errorBody = await response.text();
            console.error("GROQ ERROR:", response.status, errorBody);
            return NextResponse.json(
                { error: "Groq request failed" },
                { status: 502 }
            );
        }

        const data = (await response.json()) as GroqChatCompletionResponse;
        const content = data.choices?.[0]?.message?.content ?? "";
        const insight = parseInsight(content);

        if (!insight) {
            return NextResponse.json(
                { error: "Invalid Groq response" },
                { status: 502 }
            );
        }

        return NextResponse.json({ insight });
    } catch (error) {
        console.error("Quadrant insight error:", error);

        return NextResponse.json(
            { error: "Unexpected error" },
            { status: 502 }
        );
    }
}
