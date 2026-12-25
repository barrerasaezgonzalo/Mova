import { QuadrantId } from "../types";

export function normalizeQuadrant(value: unknown): QuadrantId | null {
    if (typeof value !== "string") return null;

    const normalized = value.trim().toUpperCase();

    if (normalized === "INBOX") return "INBOX";
    if (normalized === "ACTION" || normalized === "DO") return "ACTION";
    if (normalized === "SCHEDULE") return "SCHEDULE";
    if (normalized === "REFERENCE") return "REFERENCE";

    return null;
}

export function parseInsight(content: string): string | null {
    const cleaned = content.replace(/```json|```/gi, "").trim();

    try {
        const parsed: unknown = JSON.parse(cleaned);

        if (
            typeof parsed === "object" &&
            parsed !== null &&
            "insight" in parsed &&
            typeof parsed.insight === "string"
        ) {
            return parsed.insight.trim();
        }
    } catch {
        return null;
    }

    return null;
}

export function buildFallbackNote(text: string): string {
  const cleaned = text.trim().replace(/\s+/g, " ");
  if (!cleaned) return "";
  return [
    `- Definir objetivo claro para: ${cleaned}`,
    "- Dividir en el primer paso de 15 minutos",
    "- Registrar avance y siguiente fecha",
  ].join("\n");
}

function normalizeNoteValue(value: unknown): string | null {
  if (typeof value === "string" && value.trim()) {
    const normalized = value.replace(/\\n/g, "\n").trim();
    const lines = normalized
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => (line.startsWith("- ") ? line : `- ${line.replace(/^[-*•]\s*/, "")}`));
    return lines.length > 0 ? lines.join("\n") : null;
  }
  if (Array.isArray(value)) {
    const lines = value
      .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
      .map((item) => {
        const trimmed = item.trim();
        return trimmed.startsWith("- ") ? trimmed : `- ${trimmed.replace(/^[-*•]\s*/, "")}`;
      });
    return lines.length > 0 ? lines.join("\n") : null;
  }
  return null;
}

export function parseNoteJson(content: string): string | null {
  const match = content.match(/\{[\s\S]*\}/);
  const raw = match ? match[0] : content;
  try {
    const parsed = JSON.parse(raw) as { note?: unknown };
    return normalizeNoteValue(parsed.note);
  } catch {
    return null;
  }
}