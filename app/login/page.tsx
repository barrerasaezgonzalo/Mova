"use client";

import { LogIn, LogOut } from "lucide-react";
import { useAuth } from "@/app/hooks/useAuth";
import { useState } from "react";

export default function LoginPage() {
  const { user, loading, loginWithGoogle, logout } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleAction = async () => {
    setIsProcessing(true);

    try {
      if (user) {
        await logout();
      } else {
        await loginWithGoogle();
      }
    } catch (error) {
      console.error("Error de autenticación:", error);
      setIsProcessing(false);
    }
  };

  const isLoggedIn = Boolean(user);

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 px-6 text-neutral-200">
      <section className="w-full max-w-md rounded-2xl border border-neutral-800 bg-neutral-900 p-8 shadow-2xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400">
            {isLoggedIn ? <LogOut size={22} /> : <LogIn size={22} />}
          </div>

          <h1 className="text-2xl font-semibold text-white">
            {loading
              ? "Verifying session..."
              : isLoggedIn
                ? "Session started"
                : "Welcome"}
          </h1>

          <p className="mt-2 text-sm text-neutral-500">
            {isLoggedIn
              ? user?.email
              : "Log in to access your session."}
          </p>
        </div>

        <button
          type="button"
          onClick={handleAction}
          disabled={loading || isProcessing}
          className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-orange-400 px-4 text-sm font-medium text-white transition hover:bg-orange-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoggedIn ? <LogOut size={17} /> : <LogIn size={17} />}
          {loading
            ? "Verifying..."
            : isProcessing
              ? "Processing..."
              : isLoggedIn
                ? "Log out"
                : "Sign in with Google"}
        </button>

        <p className="mt-5 text-center text-xs text-neutral-600">
          {isLoggedIn
            ? "Session authenticated via Google"
            : "Secure access via Google"}
        </p>
      </section>
    </main>
  );
}
