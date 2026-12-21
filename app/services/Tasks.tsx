import { supabase } from "../lib/supabaseClient";
import { QuadrantId, Task } from "../types";

interface DatabaseTask {
    id: string;
    user_id: string;
    title: string;
    important: boolean;
    due_date: string | null;
    note: string;
    completed: boolean;
    quadrant: QuadrantId;
}

function mapTask(data: DatabaseTask): Task {
    return {
        id: data.id,
        title: data.title,
        important: data.important,
        dueDate: data.due_date ?? "",
        note: data.note,
        completed: data.completed,
        quadrant: data.quadrant,
    };
}

// GET: Obtener tareas
export async function getTasks(): Promise<Task[]> {
    const { data, error } = await supabase
        .from("mv_tasks")
        .select("*")
        .order("due_date", { ascending: true, nullsFirst: false })
        .order("created_at", { ascending: false });

    if (error) throw error;

    return (data as DatabaseTask[]).map(mapTask);
}

// POST: Crear tarea
export async function createTask(
    userId: string,
    task: Omit<Task, "id">
): Promise<Task> {
    const { data, error } = await supabase
        .from("mv_tasks")
        .insert({
            user_id: userId,
            title: task.title,
            important: task.important,
            due_date: task.dueDate || null,
            note: task.note,
            completed: task.completed,
            quadrant: task.quadrant,
        })
        .select("*")
        .single();

    if (error) throw error;

    return mapTask(data as DatabaseTask);
}

// PUT: Actualizar tarea
export async function updateTask(task: Task): Promise<void> {
    const { error } = await supabase
        .from("mv_tasks")
        .update({
            title: task.title,
            important: task.important,
            due_date: task.dueDate || null,
            note: task.note,
            completed: task.completed,
            quadrant: task.quadrant,
            updated_at: new Date().toISOString(),
        })
        .eq("id", task.id);

    if (error) throw error;
}

// DELETE: Eliminar tarea
export async function deleteTask(id: string): Promise<void> {
    const { error } = await supabase
        .from("mv_tasks")
        .delete()
        .eq("id", id);

    if (error) throw error;
}
