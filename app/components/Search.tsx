import { X } from "lucide-react";
import { useTasksContext } from "../providers/TasksProvider";

export function Search() {
  const { search, setSearch } = useTasksContext();

  return (
    <div className="flex items-center gap-2 ml-auto ">
      <div className="relative">
        <input
          autoFocus
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
          className="w-base rounded border border-white/20 bg-zinc-950 px-3.5 py-2.5 pr-10 text-sm text-zinc-400 placeholder-zinc-400 outline-none focus:border-orange-400/70 focus:ring-0.5"
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            title="Limpiar tema"
            aria-label="Limpiar tema"
            className="absolute right-3 top-1/2 flex -translate-y-1/2 cursor-pointer items-center justify-center text-neutral-500 transition hover:text-white"
          >
            <X size={18} />
          </button>
        )}
      </div>
    </div>
  );
}
