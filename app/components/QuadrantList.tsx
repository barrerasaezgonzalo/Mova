"use client";

import { QUADRANTS } from "@/app/constants";
import { useTasksContext } from "@/app/providers/TasksProvider";
import { useQuadrantInsights } from "@/app/hooks/useQuadrantInsights";
import { QuadrantTasks } from "./QuadrantTasks";
import { Sparkles, LoaderCircle, RotateCw } from "lucide-react";
import type { QuadrantId } from "../types";

export function QuadrantList() {
  const {
    filteredTasks: tasks,
    dragOverQuadrant,
    handleDragOver,
    handleDragLeave,
    handleDrop,
  } = useTasksContext();

  const { insights, loading, generateInsight } = useQuadrantInsights(tasks);

  return (
    <div className="grid w-full flex-1 grid-cols-1 gap-5 md:grid-cols-2">
      {QUADRANTS.map((quadrant) => {
        const quadrantKey = String(quadrant.id).toUpperCase() as QuadrantId;

        const quadrantTasks = tasks
          .filter((task) => task.quadrant === quadrantKey)
          .sort((a, b) => {
            if (a.featured !== b.featured) {
              return Number(b.featured) - Number(a.featured);
            }

            return (a.dueDate || "9999-12-31").localeCompare(
              b.dueDate || "9999-12-31",
            );
          });

        const isOver = String(dragOverQuadrant).toLowerCase() === quadrantKey;

        const aiText = insights[quadrantKey];
        const isLoading = loading[quadrantKey];

        return (
          <div
            key={quadrant.id}
            onDragOver={(e) => handleDragOver(e, quadrantKey)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, quadrantKey)}
            className={`flex h-80 min-h-0 flex-col overflow-hidden rounded-xl border bg-zinc-900 shadow-lg transition-colors ${
              isOver ? "border-orange-500" : "border-white/20"
            }`}
          >
            <div
              className={`flex flex-col gap-2 px-5 py-3.5 ${quadrant.headerClass}`}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold uppercase tracking-wider">
                  {quadrant.title}
                </h2>

                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${quadrant.badgeClass}`}
                >
                  {quadrantTasks.length}
                </span>
              </div>

              {quadrantTasks.length > 0 && (
                <div className="flex items-center gap-2">
                  {isLoading ? (
                    <span className="flex items-center gap-2 text-sm text-amber-400">
                      <LoaderCircle size={15} className="animate-spin" />
                      Generating insight...
                    </span>
                  ) : aiText ? (
                    <>
                      <p className="flex flex-1 items-center gap-2 text-sm text-amber-400">
                        <Sparkles size={15} className="shrink-0" />
                        {aiText}
                      </p>

                      <button
                        type="button"
                        onClick={() => void generateInsight(quadrantKey)}
                        aria-label="Generate another AI insight"
                        className="shrink-0 cursor-pointer rounded text-amber-300/80 transition hover:bg-white/10 hover:text-amber-200"
                      >
                        <RotateCw size={15} />
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => void generateInsight(quadrantKey)}
                      className="flex cursor-pointer items-center gap-2 text-sm text-amber-400/80 transition hover:text-amber-300"
                    >
                      <Sparkles size={15} />
                      Get AI insights for your tasks?
                    </button>
                  )}
                </div>
              )}
            </div>

            <ul className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto p-4">
              {quadrantTasks.length === 0 ? (
                <li className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-zinc-700 p-4 text-sm text-zinc-500">
                  Drag & drop tasks here
                </li>
              ) : (
                quadrantTasks.map((task) => (
                  <QuadrantTasks key={task.id} task={task} />
                ))
              )}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
