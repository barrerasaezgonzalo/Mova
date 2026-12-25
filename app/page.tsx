"use client";
import { Header } from "./components/Header";
import { CaptureForm } from "./components/CaptureForm";
import { useTasksContext } from "./providers/TasksProvider";
import { QuadrantList } from "./components/QuadrantList";
import { EditTask } from "./components/EditTask";
import { RemoveTask } from "./components/RemoveTask";
import { useAuth } from "./hooks/useAuth";
import { LogoutUser } from "./components/LogoutUser";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Dock } from "./components/Dock";

export function MovaBoard() {
  const { openMenuId, setOpenMenuId } = useTasksContext();
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user === null) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return null;
  }

  return (
    <>
      <div className="group fixed left-0 top-1/2 z-50 -translate-y-1/2">
        <Dock />
      </div>

      <div
        className="w-full"
        onClick={() => {
          if (openMenuId) setOpenMenuId(null);
        }}
      >
        <div className="flex min-h-screen max-w-7xl mx-auto flex-col gap-6 bg-zinc-950 px-4 py-6 lg:px-10 font-mono">
          <Header />
          <CaptureForm />
          <QuadrantList />
          <EditTask />
          <RemoveTask />
          <LogoutUser />
        </div>
      </div>
    </>
  );
}

export default MovaBoard;
