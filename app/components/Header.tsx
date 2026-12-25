import { useTasksContext } from "@/app/providers/TasksProvider";
import { LogOut } from "lucide-react";
import { Search } from "./Search";

export function Header() {
  const { handleLogoutUser} = useTasksContext();

  return (
    <header className="flex items-center justify-between">
      <div className="flex flex-col">
        <h1 className="text-3xl text-zinc-100 font-bold tracking-widest">
          MOVA
        </h1>
        <p className="text-sm text-zinc-400">Capture. Organize. Do.</p>
      </div>
      
      <Search />
      <div
        onClick={handleLogoutUser}
        className="flex items-center text-zinc-400 gap-2 text-sm hover:text-rose-400 cursor-pointer ml-4"
      >
        <LogOut size={24} />
        Logout
      </div>
    </header>
  );
}
