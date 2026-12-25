import { supabase } from "../lib/supabaseClient";
import { QuadrantId, Task } from "../types";

interface DatabaseTask {
  id: string;
  user_id: string;
  title: string;
  featured: boolean;
  due_date: string | null;
  note: string;
  completed: boolean;
  quadrant: string;
}
function toDbQuadrant(value: string): string {
  const normalized = value.trim().toLowerCase();

  if (normalized === "action" || normalized === "do") return "action";

  if (["inbox", "queued", "ideas"].includes(normalized)) {
    return normalized;
  }

  return "inbox";
}

function fromDbQuadrant(value: string): QuadrantId {
  const normalized = value.trim().toLowerCase();

  if (normalized === "action" || normalized === "do") {
    return "ACTION";
  }

  if (normalized === "queued") return "QUEUED";
  if (normalized === "ideas") return "IDEAS";

  return "INBOX";
}

function mapTask(data: DatabaseTask): Task {
  return {
    id: data.id,
    title: data.title,
    featured: data.featured,
    dueDate: data.due_date ?? "",
    note: data.note,
    completed: data.completed,
    quadrant: fromDbQuadrant(data.quadrant),
  };
}

function formatSupabaseError(error: {
  message?: string;
  code?: string;
  details?: string;
  hint?: string;
}): Error {
  const parts = [
    error.code ? `[${error.code}]` : null,
    error.message ?? "Supabase request failed",
    error.details ? `details: ${error.details}` : null,
    error.hint ? `hint: ${error.hint}` : null,
  ].filter((part): part is string => Boolean(part));

  return new Error(parts.join(" | "));
}

export async function getTasks(): Promise<Task[]> {
  const { data, error } = await supabase
    .from("mv_tasks")
    .select("*")
    .order("due_date", { ascending: true, nullsFirst: false })
    .order("featured", { ascending: false, nullsFirst: false })
    .order("updated_at", { ascending: false });

  if (error) throw formatSupabaseError(error);

  return (data as DatabaseTask[]).map(mapTask);
}

export async function createTask(
  userId: string,
  task: Omit<Task, "id">,
): Promise<Task> {
  const { data, error } = await supabase
    .from("mv_tasks")
    .insert({
      user_id: userId,
      title: task.title,
      featured: task.featured,
      due_date: task.dueDate || null,
      note: task.note,
      completed: task.completed,
      quadrant: toDbQuadrant(task.quadrant),
    })
    .select("*")
    .single();

  if (error) throw formatSupabaseError(error);

  return mapTask(data as DatabaseTask);
}

export async function updateTask(task: Task): Promise<void> {
  const { error } = await supabase
    .from("mv_tasks")
    .update({
      title: task.title,
      featured: task.featured,
      due_date: task.dueDate || null,
      note: task.note,
      completed: task.completed,
      quadrant: toDbQuadrant(task.quadrant),
      updated_at: new Date().toISOString(),
    })
    .eq("id", task.id);

  if (error) throw formatSupabaseError(error);
}

export async function deleteTask(id: string): Promise<void> {
  const { error } = await supabase.from("mv_tasks").delete().eq("id", id);

  if (error) throw formatSupabaseError(error);
}
