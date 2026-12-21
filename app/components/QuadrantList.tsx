"use client";

import { QUADRANTS } from "@/app/constants";
import { useTasksContext } from "@/app/providers/TasksProvider";
import { useQuadrantInsights } from "@/app/hooks/useQuadrantInsights";
import { QuadrantTasks } from "./QuadrantTasks";
import { RotateCw, Sparkle } from "lucide-react";
import { QuadrantId } from "../types";

export function QuadrantList() {
  const {
    tasks,
    dragOverQuadrant,
    handleDragOver,
    handleDragLeave,
    handleDrop,
  } = useTasksContext();

  const { insights, isLoadingInsights, refreshInsights } = useQuadrantInsights(tasks);

  return (
    <div className="grid w-full flex-1 grid-cols-1 gap-5 md:grid-cols-2">
      {QUADRANTS.map((quadrant) => {
        const quadrantKey = String(quadrant.id).toLowerCase() as QuadrantId;
        const quadrantTasks = tasks.filter(
          (t) => String(t.quadrant).toLowerCase() === quadrantKey,
        );
        const isOver = String(dragOverQuadrant).toLowerCase() === quadrantKey;
        const insightMap = insights as Record<string, string | undefined>;
        const aiText =
          insightMap[String(quadrant.id)] ??
          insightMap[quadrantKey] ??
          insightMap[String(quadrant.id).toUpperCase()] ??
          "";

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
              <div className="flex items-center gap-2">
                {!isLoadingInsights && aiText ? (
                  <p className="flex items-center gap-2 text-xs text-amber-400">
                    <Sparkle size={15} className="shrink-0" />
                    {aiText}
                  </p>
                ) : null}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    refreshInsights();
                  }}
                  disabled={isLoadingInsights}
                  aria-label={`Regenerate ${quadrant.title} insight`}
                  className="shrink-0 cursor-pointer rounded text-amber-300/80 transition hover:bg-white/10 hover:text-amber-200 disabled:opacity-50"
                >
                  <RotateCw size={15} className={isLoadingInsights ? "animate-spin" : ""} />
                </button>
              </div>
            </div>
            <ul className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto p-4">
              {quadrantTasks.length === 0 ? (
                <li className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-zinc-700 p-4 text-sm text-zinc-500">
                  Drag & drop tasks here
                </li>
              ) : (
                quadrantTasks.map((task) => {
                  return <QuadrantTasks key={task.id} task={task} />;
                })
              )}
            </ul>
          </div>
        );
      })}
    </div>
  );
}