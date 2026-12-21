import { useTasksContext } from '@/app/providers/TasksProvider';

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
        <div className="flex w-full  border-white/20">
            <form
                onSubmit={handleAddTask}
                className="flex w-full flex-col gap-4">
                <div className="flex w-full items-center gap-4">
                    <div className="flex items-center gap-2">
                        <input
                            autoFocus
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Capture that thought..."
                            className="w-3xl  rounded border border-white/20 bg-zinc-950 px-3.5 py-2.5 pr-10 text-sm text-zinc-400 placeholder-zinc-400 outline-none focus:border-orange-400/70 focus:ring-0.5"
                        />
                    </div>
                    <div className="flex items-center gap-2">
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
                    </div>
                    <div className="flex items-center gap-2">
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
                    </div>
                    <div className="flex items-center gap-2">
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
                </div>
                <div className="flex w-full items-start gap-4">
                    <p className="relavite left-0 flex flex-col text-orange-400/70 text-xs">Takes less than two minutes, dont capture it—just do it</p>
                </div>
            </form>
        </div>
    );
}