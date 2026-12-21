import { useTasksContext } from "@/app/providers/TasksProvider";

export function EditTask(){

 const {
        editingTask,
        setEditingTask,
        handleSaveEdit,
    } = useTasksContext();

    return (
        <>
        {editingTask && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setEditingTask(null)}
        >
          <form
            onSubmit={handleSaveEdit}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-white/20 bg-zinc-900 p-4 sm:p-6 shadow-2xl"
          >
            <h3 className="mb-4 text-base font-semibold text-zinc-100">
              Edit task
            </h3>

            <div className="flex flex-col gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-zinc-400">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={editingTask.title}
                  onChange={(e) =>
                    setEditingTask({ ...editingTask, title: e.target.value })
                  }
                  className="w-full rounded border border-white/20 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-orange-400/70 focus:ring-0.5"
                />
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex-1">
                  <label className="mb-1.5 block text-sm font-medium text-zinc-400">
                    Due date
                  </label>
                  <input
                    type="date"
                    value={editingTask.dueDate}
                    onClick={(e) => {
                      const input = e.currentTarget;
                      if (typeof input.showPicker === "function") {
                        input.showPicker();
                      }
                    }}
                    onChange={(e) =>
                      setEditingTask({
                        ...editingTask,
                        dueDate: e.target.value,
                      })
                    }
                    className="w-full rounded border border-white/20 bg-zinc-950 px-3 py-2 text-sm text-zinc-200 outline-none scheme-dark focus:border-orange-400/70"
                  />
                </div>

                <label className="mt-5 flex cursor-pointer items-center gap-2 text-sm text-zinc-300">
                  <input
                    type="checkbox"
                    checked={editingTask.important}
                    onChange={(e) =>
                      setEditingTask({
                        ...editingTask,
                        important: e.target.checked,
                      })
                    }
                   className="h-4 w-4 appearance-none cursor-pointer border border-white/20 bg-zinc-800 
                        checked:border-orange-400 checked:bg-orange-400
                        after:block after:text-center after:text-xs after:font-bold after:leading-3.5 after:text-zinc-950
                        checked:after:content-['✓']" />
                  Important
                </label>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-zinc-400">
                  Note
                </label>
                <textarea
                  rows={12}
                  value={editingTask.note}
                  onChange={(e) =>
                    setEditingTask({ ...editingTask, note: e.target.value })
                  }
                  placeholder="Additional notes..."
                  className="w-full resize-none rounded border border-white/20 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:border-orange-400/70 focus:ring-0.5"
                />
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setEditingTask(null)}
                className="rounded border  cursor-pointer border-white/20  bg-zinc-800 px-4 py-2 text-sm font-medium text-zinc-300 transition hover:bg-zinc-700"
              >
                Cancel
              </button>
              <button
               disabled={!editingTask.title.trim()}
                type="submit"
                className="rounded bg-orange-400 text-zinc-950 enabled:hover:bg-orange-500 transition-colors
                    enabled:cursor-pointer px-6 py-2.5 text-sm font-medium
                    disabled:opacity-50"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}
        </>
    )
}