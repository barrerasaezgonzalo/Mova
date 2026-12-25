import { buildFallbackNote, parseNoteJson } from "@/app/lib/ai";
import { GroqChatCompletionResponse, ImproveNoteRequest } from "@/app/types";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let body: ImproveNoteRequest;
  try {
    body = (await request.json()) as ImproveNoteRequest;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const rawNote = typeof body.note === "string" ? body.note.trim() : "";
  const rawTitle = typeof body.title === "string" ? body.title.trim() : "";
  const sourceText = rawNote || rawTitle;

  const systemPrompt = [
    "Eres un asistente de notas para Mova (GTD).",
    'Devuelve ÚNICAMENTE un JSON válido con la forma: {"note": "..."}.',
    'El campo "note" SIEMPRE debe ser un string con 3 a 5 viñetas en español, separadas por saltos de línea (\\n), cada una empezando con "- ".',
    "PROHIBIDO devolver una sola línea o copiar el texto original tal cual.",
    "Transforma la nota o el título en un plan o checklist accionable y concreto.",
    'Ejemplo: {"note": "- Definir nivel actual (A2/B1)\\n- Practicar 20 min de listening diario\\n- Hacer speaking con IA o intercambio\\n- Anotar 5 frases nuevas por sesión"}',
  ].join(" ");

  if (!sourceText) {
    return NextResponse.json({ error: "Note is required" }, { status: 400 });
  }
  const fallback = buildFallbackNote(sourceText);
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ note: fallback });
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
          temperature: 0.6,
          max_tokens: 300,
          response_format: { type: "json_object" },
          messages: [
            { role: "system", content: systemPrompt },
            {
              role: "user",
              content: JSON.stringify({
                title: rawTitle,
                dueDate: typeof body.dueDate === "string" ? body.dueDate : null,
                featured: Boolean(body.featured),
                note: sourceText,
              }),
            },
          ],
        }),
      },
    );

    if (!response.ok) {
      return NextResponse.json({ note: fallback });
    }
    const data = (await response.json()) as GroqChatCompletionResponse;
    const content = data.choices?.[0]?.message?.content ?? "";
    const improved = parseNoteJson(content);
    return NextResponse.json({ note: improved ?? fallback });
  } catch {
    return NextResponse.json({ note: fallback });
  }
}
