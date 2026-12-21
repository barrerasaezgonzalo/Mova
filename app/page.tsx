"use client";
import { Header } from './components/ui/Header';
import { Form } from './components/form/Form';
import { useTasksContext } from "./providers/TasksProvider";
import { QuadrantList } from './components/quadrant/QuadrantList';
import { EditTask } from './components/tasks/EditTask';
import { RemoveTask } from './components/tasks/RemoveTask';
import { useAuth } from './hooks/useAuth';
import { LogoutUser } from './components/ui/LogoutUser';
import { useRouter } from "next/navigation";
import { useEffect } from 'react';

export const MovaBoard: React.FC = () => {
  const { openMenuId, setOpenMenuId } = useTasksContext();
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user === null) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  if (!user) {
    return null;
  }

  return (

    <div className="w-full" onClick={() => { if (openMenuId) setOpenMenuId(null); }}>
      <div className="flex min-h-screen max-w-7xl mx-auto flex-col gap-6 bg-zinc-950 px-4 py-6 lg:px-10 font-mono">
        <Header />
        <Form />
        <QuadrantList />
        <EditTask />
        <RemoveTask />
        <LogoutUser />
      </div>
    </div>
  );
};

export default MovaBoard;