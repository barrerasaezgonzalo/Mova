
const DEFAULT_QUADRANT_AI = {
  INBOX: "Clarify your shortest task to start.",
  ACTION: "No active tasks — pull one from INBOX.",
  SCHEDULE: "Nothing scheduled yet — add a date.",
  REFERENCE: "Empty for now — save key notes.",
} as const;

export const QUADRANTS = [
  {
    id: "INBOX",
    title: "INBOX",
    AI: DEFAULT_QUADRANT_AI.INBOX,
    headerClass: "bg-zinc-800/90 text-zinc-100",
    badgeClass: "bg-zinc-700 text-zinc-200",
  },
  {
    id: "ACTION",
    title: "ACTION",
    AI: DEFAULT_QUADRANT_AI.ACTION,
    headerClass: "bg-blue-950/80 text-blue-200",
    badgeClass: "bg-blue-900 text-blue-200",
  },
  {
    id: "SCHEDULE",
    title: "SCHEDULE",
    AI: DEFAULT_QUADRANT_AI.SCHEDULE,
    headerClass: "bg-amber-950/80 text-amber-200",
    badgeClass: "bg-amber-900 text-amber-200",
  },
  {
    id: "REFERENCE",
    title: "REFERENCE",
    AI: DEFAULT_QUADRANT_AI.REFERENCE,
    headerClass: "bg-emerald-950/80 text-emerald-200",
    badgeClass: "bg-emerald-900 text-emerald-200",
  },
] as const;