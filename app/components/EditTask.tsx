"use client";
import { useTasksContext } from "../providers/TasksProvider";
import { EditTaskForm } from "./EditTaskForm";

export function EditTask() {
    const {
        editingTask,
        setEditingTask,
        handleSaveEdit,
    } = useTasksContext();

    if (!editingTask) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setEditingTask(null)} >
            <form
                onSubmit={handleSaveEdit}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-white/20 bg-zinc-900 p-4 shadow-2xl sm:p-6" >
                <h3 className="mb-4 text-base font-semibold text-zinc-100">
                    Edit task
                </h3>

                <EditTaskForm />

                <div className="mt-6 flex justify-end gap-2.5 border-t border-white/10 pt-4">
                    <button
                        type="button"
                        onClick={() => setEditingTask(null)}
                        className="cursor-pointer rounded border border-white/20 bg-zinc-800 px-4 py-2 text-sm font-medium text-zinc-300 transition hover:bg-zinc-700"
                    >
                        Cancel
                    </button>

                    <button
                        disabled={!editingTask.title.trim()}
                        type="submit"
                        className="rounded bg-orange-400 px-6 py-2.5 text-sm font-medium text-zinc-950 transition-colors enabled:cursor-pointer enabled:hover:bg-orange-500 disabled:opacity-50"
                    >
                        Save
                    </button>
                </div>
            </form>
        </div>
    );
}