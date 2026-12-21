
import { Task } from "@/app/types";
import { useTasksContext } from "@/app/providers/TasksProvider";
import {
    CalendarArrowRight,
    SquarePen,
    StickyNote,
    Trash
} from "lucide-react";
import { formatDate, isOverdue } from "@/app/lib/utils";

export function QuadrantTasks({ task }: { task: Task }) {
    const {
        handleDragStart,
        setDraggedTaskId,
        setDragOverQuadrant,
        draggedTaskId,
        handleToggleComplete,
        handleToggleNote,
        handleOpenEdit,
        handleRequestDelete,
        expandedTaskId
    } = useTasksContext();

    const isExpanded = expandedTaskId === task.id;

    return (
        <li
            draggable
            onDragStart={(e) => handleDragStart(e, task.id)}
            onDragEnd={() => {
                setDraggedTaskId(null);
                setDragOverQuadrant(null);
            }}
            className={`group relative  cursor-grab flex flex-col rounded-lg border border-white/20 bg-zinc-950/30 px-3.5 py-3 shadow-sm transition hover:border-zinc-700 hover:bg-zinc-950/50 ${
                draggedTaskId === task.id ? "opacity-40" : "opacity-100"
            }`}
        >
            <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                    <button
                        type="button"
                        onClick={() => handleToggleComplete(task.id)}
                        aria-label="Mark as complete"
                        className={`flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full border transition ${
                            task.completed
                                ? "border-emerald-500/70 bg-emerald-500/70 text-zinc-950"
                                : "border-zinc-600 text-transparent hover:border-emerald-500/70"
                        }`}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-3.5 w-3.5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                        >
                            <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </button>

                    <div className="flex min-w-0 flex-1 flex-col">
                        <span
                            className={`flex items-center gap-2 truncate text-sm ${
                                task.completed
                                    ? "text-zinc-500 line-through"
                                    : "text-zinc-100"
                            }`}
                        >
                            {task.title}

                            {task.important && (
                                <span className="ml-2 inline-flex items-center gap-1.5 rounded border border-red-500/20 bg-red-500/10 px-2.5 py-0.5 text-[10px] text-red-400 select-none">
                                    Important
                                </span>
                            )}
                        </span>

                        {(task.dueDate || task.note) && (
                            <div className="mr-2 mt-1 flex flex-wrap items-center gap-2.5 text-[11px]">
                                {task.dueDate && (
                                    <span className="flex items-center gap-1 text-zinc-400">
                                        <CalendarArrowRight className="h-3 w-3" />
                                        <span className={isOverdue(task.dueDate) ? "text-red-400" : "text-zinc-400"}>
                                            {formatDate(task.dueDate)}
                                        </span>
                                    </span>
                                )}

                                {task.note && (
                                    <button
                                        type="button"
                                        onClick={() => handleToggleNote(task.id)}
                                        className="flex cursor-pointer items-center gap-1 text-orange-400 hover:text-orange-300"
                                    >
                                        <StickyNote className="h-3 w-3" />
                                        Note
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                <div
                    className="relative flex shrink-0 items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                >
                    <button
                        type="button"
                        aria-label="Edit task"
                        onClick={() => handleOpenEdit(task)}
                        className="cursor-pointer"
                    >
                        <SquarePen className="h-5 w-5 text-zinc-400 hover:text-zinc-200" />
                    </button>

                    <button
                        type="button"
                        aria-label="Delete task"
                        onClick={() => handleRequestDelete(task)}
                        className="cursor-pointer"
                    >
                        <Trash className="h-5 w-5 text-zinc-400 hover:text-rose-400" />
                    </button>
                </div>
            </div>

            {isExpanded && task.note && (
                <div className="mt-2.5 whitespace-pre-wrap border-t border-zinc-800/80 pt-2.5 text-xs text-zinc-300">
                    {task.note}
                </div>
            )}
        </li>
    );
}
