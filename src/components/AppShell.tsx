import { BookOpen, LogOut, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, signOut } = useAuth();
  const [dark, setDark] = useState(
    () => localStorage.getItem("readly-theme") === "dark"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("readly-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950 transition-colors dark:bg-zinc-950 dark:text-white">
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/80 backdrop-blur-xl dark:border-zinc-800/80 dark:bg-zinc-950/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="rounded-xl bg-zinc-950 p-2 text-white dark:bg-white dark:text-zinc-950">
              <BookOpen className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight">Readly</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden max-w-48 truncate text-sm text-zinc-500 sm:block dark:text-zinc-400">
              {user?.email}
            </span>
            <button
              onClick={() => setDark((value) => !value)}
              className="rounded-xl border border-zinc-200 p-2.5 transition hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-900"
              aria-label="Toggle dark mode"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              onClick={() => void signOut()}
              className="rounded-xl border border-zinc-200 p-2.5 transition hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-900"
              aria-label="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}