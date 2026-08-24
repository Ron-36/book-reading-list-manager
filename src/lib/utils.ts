import type { BookStatus } from "../types/book";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function statusLabel(status: BookStatus) {
  return {
    to_read: "To Read",
    in_progress: "In Progress",
    finished: "Finished",
  }[status];
}

export function statusClass(status: BookStatus) {
  return {
    to_read: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200",
    in_progress: "bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300",
    finished: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
  }[status];
}

export function formatDate(value: string | null) {
  if (!value) return "No target date";
  return new Intl.DateTimeFormat(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${value}T00:00:00`));
}

export function bookProgress(current: number, total: number) {
  return total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;
}