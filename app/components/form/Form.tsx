import { useTasksContext } from '@/app/providers/TasksProvider';
import { X } from 'lucide-react';

export function Form() {
    const {
        title,
        setTitle,
        important,
        setImportant,
        dueDate,
        setDueDate,
        handleAddTask
    } = useTasksContext();

    return (
        <form
            onSubmit={handleAddTask}
            className="flex w-full flex-col gap-3 rounded-lg border border-white/10 bg-zinc-900 p-4 shadow-lg sm:flex-row sm:items-center"
        >
            <div className="relative flex-1">
                <input
                    autoFocus
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Capture that thought..."
                    className="w-full rounded border border-white/20 bg-zinc-950 px-3.5 py-2.5 pr-10 text-sm text-zinc-400 placeholder-zinc-400 outline-none focus:border-orange-400/70 focus:ring-0.5"
                />
                {title && (
                    <button
                        type="button"
                        onClick={() => setTitle("")}
                        aria-label="Clear task title"
                        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-zinc-400 hover:text-zinc-200"
                    >
                        <X size={18} />
                    </button>
                )}
            </div>
            <div className="flex flex-wrap items-center gap-3">
                <label className="flex cursor-pointer items-center gap-2 rounded border border-white/20 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-400 transition focus-within:border-orange-400/70 focus-within:ring-1 focus-within:ring-orange-400/20">
                    <input
                        type="checkbox"
                        checked={important}
                        onChange={(e) => setImportant(e.target.checked)}
                        className="h-4 w-4 appearance-none cursor-pointer border border-white/20 bg-zinc-800 
                        checked:border-orange-400 checked:bg-orange-400
                        after:block after:text-center after:text-xs after:font-bold after:leading-3.5 after:text-zinc-950
                        checked:after:content-['✓']" />
                    Important
                </label>
                <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    onClick={(e) => {
                        const input = e.currentTarget;
                        if (typeof input.showPicker === "function") {
                            input.showPicker();
                        }
                    }}
                    className="rounded cursor-pointer border border-white/20 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-400 outline-none scheme-dark focus:border-orange-400/70 focus:ring-0.5 "
                />
                <button
                    disabled={!title.trim()}
                    type="submit"
                    className="rounded bg-orange-400 text-zinc-950 enabled:hover:bg-orange-500 transition-colors
                    enabled:cursor-pointer px-6 py-2.5 text-sm font-medium
                    disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Capture
                </button>
            </div>
        </form>
    );
}