import { CalendarDays, MoreVertical, Pencil, Trash2 } from "lucide-react";
import { useState, type ReactNode } from "react";
import type { Book } from "../types/book";
import { bookProgress, cn, formatDate, statusClass, statusLabel } from "../lib/utils";

interface BookCardProps {
  book: Book;
  onEdit: (book: Book) => void;
  onDelete: (book: Book) => void;
  onFinish: (book: Book) => void;
}

function Header({ children }: { children: ReactNode }) {
  return <div className="mb-4 flex items-start justify-between gap-3">{children}</div>;
}

function Progress({ book }: { book: Book }) {
  const progress = bookProgress(book.current_page, book.total_pages);

  return (
    <div className="mt-5">
      <div className="mb-2 flex justify-between text-xs text-zinc-500 dark:text-zinc-400">
        <span>Reading progress</span>
        <span className="font-semibold text-zinc-700 dark:text-zinc-200">{progress}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
        <div
          className="h-full rounded-full bg-zinc-950 transition-all dark:bg-white"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
        {book.current_page} / {book.total_pages} pages
      </p>
    </div>
  );
}

function Actions({
  book,
  onEdit,
  onDelete,
  onFinish,
}: {
  book: Book;
  onEdit: (book: Book) => void;
  onDelete: (book: Book) => void;
  onFinish: (book: Book) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((value) => !value)}
        className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
        aria-label="Book actions"
      >
        <MoreVertical className="h-4 w-4" />
      </button>

      {open && (
        <div className="absolute right-0 top-8 z-20 w-44 rounded-xl border border-zinc-200 bg-white p-1 shadow-xl dark:border-zinc-700 dark:bg-zinc-900">
          <button
            onClick={() => {
              setOpen(false);
              onEdit(book);
            }}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <Pencil className="h-4 w-4" /> Edit book
          </button>
          {book.status !== "finished" && (
            <button
              onClick={() => {
                setOpen(false);
                onFinish(book);
              }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              ✓ Mark finished
            </button>
          )}
          <button
            onClick={() => {
              setOpen(false);
              onDelete(book);
            }}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
          >
            <Trash2 className="h-4 w-4" /> Delete
          </button>
        </div>
      )}
    </div>
  );
}

function BookCard({ book, onEdit, onDelete, onFinish }: BookCardProps) {
  return (
    <article className="group rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
      <Header>
        <div className="min-w-0">
          <h3 className="truncate font-semibold">{book.title}</h3>
          <p className="mt-1 truncate text-sm text-zinc-500 dark:text-zinc-400">
            by {book.author}
          </p>
        </div>
        <Actions book={book} onEdit={onEdit} onDelete={onDelete} onFinish={onFinish} />
      </Header>

      <div className="flex flex-wrap items-center gap-2">
        <span className={cn("rounded-full px-2.5 py-1 text-xs font-medium", statusClass(book.status))}>
          {statusLabel(book.status)}
        </span>
        {book.genre && (
          <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
            {book.genre}
          </span>
        )}
      </div>

      <Progress book={book} />

      <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        <span className="flex items-center gap-1.5">
          <CalendarDays className="h-3.5 w-3.5" />
          {formatDate(book.target_finish_date)}
        </span>

        {book.status === "finished" && book.rating && (
          <span className="tracking-wide text-amber-500">
            {"★".repeat(book.rating)}
            <span className="text-zinc-300 dark:text-zinc-700">{"★".repeat(5 - book.rating)}</span>
          </span>
        )}
      </div>
    </article>
  );
}

BookCard.Header = Header;
BookCard.Progress = Progress;
BookCard.Actions = Actions;

export { BookCard };