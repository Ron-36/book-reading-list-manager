export function LoadingSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
        >
          <div className="mb-4 h-5 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="mb-2 h-4 w-1/2 rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="mb-8 h-4 w-1/3 rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-2 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>
      ))}
    </div>
  );
}