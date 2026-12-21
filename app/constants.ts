import { QuadrantConfig } from "./types";

export const QUADRANTS: QuadrantConfig[] = [
  {
    id: 'inbox',
    title: 'Inbox',
    headerClass: 'border-b border-zinc-800 bg-zinc-800/70 text-zinc-400',
    badgeClass: 'bg-zinc-900 text-zinc-400',
  },
  {
    id: 'do',
    title: 'Action',
    headerClass: 'border-b border-zinc-800 bg-blue-950/30 text-blue-400/70',
    badgeClass: 'bg-blue-500/20 text-blue-400/70',
  },
  {
    id: 'schedule',
    title: 'Schedule',
    headerClass: 'border-b border-zinc-800 bg-orange-500/20 text-orange-400/70',
    badgeClass: 'bg-orange-500/20 text-orange-400/70',
  },
  {
    id: 'reference',
    title: 'Reference',
    headerClass: 'border-b border-zinc-800 bg-emerald-500/20 text-emerald-400/70',
    badgeClass: 'bg-emerald-500/20 text-emerald-400/70',
  },
];