# MOVA

### Capture. Organize. Do.

MOVA is a minimalist task management application designed to help you capture thoughts, organize priorities, and focus on what matters.

Built around the **Eisenhower Matrix**, MOVA provides a simple visual workspace to organize tasks into four quadrants based on importance and scheduling needs.

## Features

- **Quick Capture** — Capture tasks quickly and keep your workflow moving.
- **Eisenhower Matrix** — Organize tasks into four customizable categories.
- **Drag & Drop** — Move tasks between quadrants intuitively.
- **Important Tasks** — Highlight important tasks with a visual indicator.
- **Due Dates** — Set deadlines and identify overdue tasks.
- **Notes** — Add additional information to any task.
- **AI Note Enhancement** — Improve and structure task notes with AI assistance.
- **AI Recommendations** — Get AI-powered suggestions to help prioritize and organize your tasks.
- **Task Management** — Create, edit, complete, and delete tasks.
- **Persistent Storage** — Keep your tasks synchronized with Supabase.
- **Google Authentication** — Secure access through Google sign-in.
- **Responsive Interface** — Minimalist design for desktop and mobile.

## The Four Quadrants

| Quadrant   | Purpose                                  |
| ---------- | ---------------------------------------- |
| **Inbox**  | Capture and organize new tasks.          |
| **Do**     | Tasks that require action and attention. |
| **QUEUED** | Tasks with specific deadlines.           |
| **IDEAS**  | Information and tasks to keep for later. |

MOVA keeps task importance independent from task location, allowing you to organize your work according to your own priorities.

## Tech Stack

- **Framework:** Next.js
- **Library:** React
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** Supabase
- **Authentication:** Supabase Auth / Google OAuth
- **Icons:** Lucide React
- **Deployment:** Vercel

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/barrerasaezgonzalo/mova.git
cd mova
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
GROQ_API_KEY=your_groq_api_key
```

### 4. Configure Supabase

Create the `mv_tasks` table in your Supabase project.

Configure Row Level Security (RLS) to ensure users can only access their own tasks.

Configure Google OAuth in Supabase Authentication.

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database

MOVA uses Supabase PostgreSQL to persist tasks.

Each task belongs to an authenticated user and contains:

- `id`
- `user_id`
- `title`
- `important`
- `due_date`
- `note`
- `completed`
- `quadrant`
- `created_at`
- `updated_at`

Row Level Security protects user data.

## Deployment

MOVA can be deployed to [Vercel](https://vercel.com).

1. Import the repository into Vercel.
2. Configure the Supabase environment variables.
3. Configure the production URL in Supabase Authentication.
4. Deploy the application.

## Philosophy

MOVA is built around a simple idea:

**Capture everything. Organize intentionally. Focus on what matters.**

No unnecessary complexity. Just a clear space to think, organize, and get things done.

---

Built with focus and simplicity.

<img width="1530" height="882" alt="Mova" src="https://github.com/user-attachments/assets/0272442b-8535-4fd3-8059-a937c98dba58" />
