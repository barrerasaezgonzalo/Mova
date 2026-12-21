# Mova

A GTD-inspired task board built with Next.js, React, and TypeScript, organized around four quadrants (`inbox`, `action`, `schedule`, and `reference`) with AI-assisted note rewriting and per-quadrant summaries.

## Features

- **Four-quadrant GTD board:** Organize tasks across `inbox`, `action`, `schedule`, and `reference` with drag-and-drop, completion toggles, due dates, and priority flags.
- **Task editor (`EditTask`):** Update titles, due dates, importance, and notes in a modal workflow.
- **AI note improvement:** Rewrite and structure task notes into actionable bullet lists via `/api/improve-note`, with one-click rollback to the original note.
- **Quadrant insights:** Generate concise summaries per quadrant via `/api/quadrant-insights` with manual refresh support.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript (strict typing, no `any`)
- **UI & Icons:** React, Tailwind CSS, Lucide React
- **AI Provider:** Groq API (`openai/gpt-oss-120b` via REST endpoints)
- **Quality & Hygiene:** ESLint, Next.js build, Knip

## Getting Started

1. Install dependencies:

   npm install

2. Configure environment variables in `.env.local`:

   GROQ_API_KEY=your_groq_api_key

3. Start the development server:

   npm run dev

## Scripts & Checks

- `npm run dev` — Run the local development server.
- `npm run build` — Create the production build.
- `npm run lint` — Run ESLint across the codebase.
- `npx knip` — Detect unused files, dependencies, and exports.

## API Routes

- `POST /api/improve-note` — Accepts task context (`title`, `dueDate`, `important`, `note`) and returns `{ note }` formatted as a concise bulleted list, with a deterministic fallback if the API key is missing or the request fails.
- `POST /api/quadrant-insights` — Accepts the current task list and returns per-quadrant insights normalized to `inbox`, `action`, `schedule`, and `reference`.

## Project Structure

- `app/components/tasks/EditTask.tsx` — Task edit modal with AI note rewriting and undo support.
- `app/hooks/useTasks.ts` — Task CRUD, drag-and-drop quadrant transitions, and modal state.
- `app/hooks/useQuadrantInsights.ts` — Debounced/keyed fetching and normalization of quadrant insights.
- `app/api/improve-note/route.ts` — Server route for note improvement.
- `app/api/quadrant-insights/route.ts` — Server route for quadrant summaries.
