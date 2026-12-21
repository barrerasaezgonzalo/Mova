import { useAuth } from "@/app/hooks/useAuth";
import { useTasksContext } from "@/app/providers/TasksProvider";

export function LogoutUser() {
  const { logoutUser, setLogoutUser } = useTasksContext();
  const { user, logout } = useAuth();
  const handleLogout = async () => {
    try {
      if (user) {
        await logout();      
      }
    } catch (error) {
      setLogoutUser(false);
      console.error(error);
    }
  };

  return (
    <>
      {logoutUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setLogoutUser(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl"
          >
            <h3 className="text-base font-semibold text-zinc-100">
              Close session?
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Are you sure you want to sign out?
            </p>
            <div className="mt-6 flex justify-end gap-2.5 pt-4 border-t border-white/10 ">
              <button
                type="button"
                 onClick={() => setLogoutUser(false)}
                className="rounded border  cursor-pointer border-white/20  bg-zinc-800 px-4 py-2 text-sm font-medium text-zinc-300 transition hover:bg-zinc-700"
              >
                Cancel
              </button>
              <button
                type="button"
                aria-label="Confirm logout"
                onClick={handleLogout}
                className="rounded bg-red-900 text-zinc-50 hover:bg-red-800 transition-colors
                        cursor-pointer px-6 py-2.5 text-sm font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}