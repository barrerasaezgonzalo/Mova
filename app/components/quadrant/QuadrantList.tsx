import { QUADRANTS } from "@/app/constants";
import { useTasksContext } from "@/app/providers/TasksProvider";
import { QuadrantTasks } from "./QuadrantTasks";

export function QuadrantList() {

  const {
    tasks,
    dragOverQuadrant,
    handleDragOver,
    handleDragLeave,
    handleDrop
  } = useTasksContext();

  return (
    <div className="grid w-full flex-1 grid-cols-1 gap-5 md:grid-cols-2">

      {QUADRANTS.map((quadrant) => {
        const quadrantTasks = tasks.filter((t) => t.quadrant === quadrant.id);
        const isOver = dragOverQuadrant === quadrant.id;
        return (
          <div
            key={quadrant.id}
            onDragOver={(e) => handleDragOver(e, quadrant.id)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, quadrant.id)}
            className={`flex h-80 min-h-0 flex-col overflow-hidden rounded-xl border bg-zinc-900 shadow-lg transition-colors ${isOver
              ? 'border-orange-500'
              : 'border-white/20'
              }`}
          >
            <div
              className={`flex items-center justify-between px-5 py-3.5 ${quadrant.headerClass}`}
            >
              <h2 className="text-sm font-semibold uppercase tracking-wider">
                {quadrant.title}
              </h2>
              <span
                className={`rounded-full px-2.5 py-1.5 text-xs font-semibold ${quadrant.badgeClass}`}
              >
                {quadrantTasks.length}
              </span>
            </div>
            <ul className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto p-4">
              {quadrantTasks.length === 0 ? (
                <li className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-zinc-700 p-4 text-sm text-zinc-500">
                  Drag & drop tasks here
                </li>
              ) : (
                quadrantTasks.map((task) => {
                  return (
                    <QuadrantTasks
                      key={task.id}
                      task={task}
                    />
                  );
                })
              )}
            </ul>
          </div>
        );
      })}
    </div>
  )
}