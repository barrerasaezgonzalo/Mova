"use client";
import { Header } from './components/Header';
import { CaptureForm } from './components/CaptureForm';
import { useTasksContext } from "./providers/TasksProvider";
import { QuadrantList } from './components/QuadrantList';
import { EditTask } from './components/EditTask';
import { RemoveTask } from './components/RemoveTask';
import { useAuth } from './hooks/useAuth';
import { LogoutUser } from './components/LogoutUser';
import { useRouter } from "next/navigation";
import { useEffect } from 'react';
import { PanelsTopLeft, BrainCircuit, Globe } from 'lucide-react';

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
      {/* Projects Dock */}
      <div className="group fixed left-0 top-1/2 z-50 -translate-y-1/2">
        <div className="flex flex-col items-center rounded-lg border border-zinc-800 bg-zinc-900/90 p-2 shadow-lg backdrop-blur-sm opacity-50 hover:opacity-100 transition-opacity duration-300">

           <a href="https://portfolio-5lcr.vercel.app/" title="Personal portfolio showcasing my work, projects, technical skills, and experience building digital products." className="cursor-pointer text-zinc-500 transition hover:text-white" target="_blank" >
              <img src="./g.png" width={20} height={20}  />
            </a>

          <div className="flex max-h-0 flex-col items-center gap-4 overflow-hidden opacity-0 transition-all duration-1200 group-hover:max-h-60 group-hover:py-1 group-hover:opacity-100 group-focus-within:max-h-60 group-focus-within:py-1 group-focus-within:opacity-100">

            <a href="https://talo-plum.vercel.app/login" title="A personal wellness application that turns how you feel into small, concrete, and realistic actions." className="cursor-pointer pt-4 text-zinc-500 transition hover:text-white" target="_blank" >
              <img src="./talo.png" width={20} height={20}  />
            </a>

            <a href="https://password-security-api-r0y8.onrender.com/" title="Generate cryptographically secure passwords and evaluate the
            strength of existing ones." className="cursor-pointer text-zinc-500 transition hover:text-white" target="_blank" >
              <img src="./password-api.png" width={20} height={20}  />
            </a>

             <a href="https://refine-steel.vercel.app/" title="Turn rough ideas into better prompts." className="cursor-pointer text-zinc-500 transition hover:text-white" target="_blank" >
              <img src="./refine.png" width={20} height={20}  />
            </a>

            <a href="https://rise-inky-rho.vercel.app/login" title=" a personal wellness application that turns how you feel into small, concrete, and realistic actions" className="cursor-pointer text-zinc-500 transition hover:text-white" target="_blank" >
              <img src="./rise.png" width={20} height={15}  />
            </a>

          </div>
        </div>
      </div>

      <div className="w-full" onClick={() => { if (openMenuId) setOpenMenuId(null); }}>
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
  )
}

export default MovaBoard;