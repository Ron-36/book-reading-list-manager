import {
  BookOpen,
  CheckCircle2,
  Library,
  Plus,
  Search,
  Target,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { AppShell } from "../components/AppShell";
import { BookCard } from "../components/BookCard";
import { BookFormModal } from "../components/BookFormModal";
import { ConfirmModal } from "../components/ConfirmModal";
import { LoadingSkeleton } from "../components/LoadingSkeleton";
import { Spotlight } from "../components/ui/Spotlight";
import { useAuth } from "../context/AuthContext";
import { useBooks } from "../hooks/useBooks";
import { useDebounce } from "../hooks/useDebounce";
import type { Book, BookFormValues, BookStatus } from "../types/book";

export function ReadingList() {
  const { user } = useAuth();
  const { books, loading, createBook, updateBook, deleteBook } = useBooks(user?.id);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"all" | BookStatus>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [deletingBook, setDeletingBook] = useState<Book | null>(null);

  const debouncedSearch = useDebounce(search);

  const filteredBooks = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return books.filter((book) => {
      const matchesSearch =
        !query ||
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query);

      const matchesStatus = status === "all" || book.status === status;
      return matchesSearch && matchesStatus;
    });
  }, [books, debouncedSearch, status]);

  const completionRate = useMemo(() => {
    if (books.length === 0) return 0;
    const finished = books.filter((book) => book.status === "finished").length;
    return Math.round((finished / books.length) * 100);
  }, [books]);

  const inProgressCount = useMemo(
    () => books.filter((book) => book.status === "in_progress").length,
    [books]
  );

  const finishedCount = useMemo(
    () => books.filter((book) => book.status === "finished").length,
    [books]
  );

  function openCreate() {
    setEditingBook(null);
    setModalOpen(true);
  }

  function openEdit(book: Book) {
    setEditingBook(book);
    setModalOpen(true);
  }

  async function handleSave(values: BookFormValues) {
    try {
      if (editingBook) {
        await updateBook(editingBook.id, values);
        toast.success("Book updated successfully.");
      } else {
        await createBook(values);
        toast.success("Book added to your reading list.");
      }
      setModalOpen(false);
      setEditingBook(null);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to save book.");
    }
  }

  async function handleDelete() {
    if (!deletingBook) return;

    try {
      await deleteBook(deletingBook.id);
      toast.success("Book removed.");
      setDeletingBook(null);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to delete book.");
    }
  }

  function handleFinish(book: Book) {
    openEdit(book);
  }

  return (
    <AppShell>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Spotlight className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                <Library className="h-3.5 w-3.5" /> Personal Library
              </div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Your reading list
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                Track what you want to read, what you are reading, and the books you have finished.
              </p>
            </div>

            <button onClick={openCreate} className="button-primary whitespace-nowrap">
              <Plus className="h-4 w-4" />
              Add book
            </button>
          </div>
        </Spotlight>

        <section className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            icon={<Target className="h-5 w-5" />}
            label="Reading completion"
            value={`${completionRate}%`}
            helper={`${finishedCount} of ${books.length} finished`}
          />
          <StatCard
            icon={<BookOpen className="h-5 w-5" />}
            label="In progress"
            value={inProgressCount}
            helper="Books currently being read"
          />
          <StatCard
            icon={<CheckCircle2 className="h-5 w-5" />}
            label="Total books"
            value={books.length}
            helper="Across your reading list"
          />
        </section>

        <section className="mt-8">
          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title or author..."
                className="input pl-10 pr-10"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex overflow-x-auto rounded-xl border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900">
              {[
                ["all", "All"],
                ["to_read", "To Read"],
                ["in_progress", "In Progress"],
                ["finished", "Finished"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  onClick={() => setStatus(value as typeof status)}
                  className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition ${
                    status === value
                      ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                      : "text-zinc-500 hover:text-zinc-950 dark:hover:text-white"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-6">
          {loading ? (
            <LoadingSkeleton />
          ) : filteredBooks.length === 0 ? (
            <EmptyState hasBooks={books.length > 0} onAdd={openCreate} />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onEdit={openEdit}
                  onDelete={setDeletingBook}
                  onFinish={handleFinish}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <BookFormModal
        open={modalOpen}
        book={editingBook}
        onClose={() => {
          setModalOpen(false);
          setEditingBook(null);
        }}
        onSubmit={handleSave}
      />

      <ConfirmModal
        open={Boolean(deletingBook)}
        title="Delete this book?"
        description={`"${deletingBook?.title}" will be permanently removed from your reading list.`}
        onClose={() => setDeletingBook(null)}
        onConfirm={() => void handleDelete()}
      />
    </AppShell>
  );
}

function StatCard({
  icon,
  label,
  value,
  helper,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  helper: string;
}) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mb-5 flex items-center justify-between">
        <div className="rounded-xl bg-zinc-100 p-2.5 dark:bg-zinc-800">{icon}</div>
        <span className="text-xs font-medium text-zinc-400">LIVE</span>
      </div>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">{label}</p>
      <p className="mt-1 text-3xl font-bold">{value}</p>
      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{helper}</p>
    </div>
  );
}

function EmptyState({ hasBooks, onAdd }: { hasBooks: boolean; onAdd: () => void }) {
  return (
    <div className="rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-14 text-center dark:border-zinc-700 dark:bg-zinc-900">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100 dark:bg-zinc-800">
        <BookOpen className="h-5 w-5" />
      </div>
      <h2 className="mt-4 font-semibold">
        {hasBooks ? "No matching books" : "Your reading list is empty"}
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-500 dark:text-zinc-400">
        {hasBooks
          ? "Try another title, author, or status filter."
          : "Add your first book and start tracking your reading progress."}
      </p>
      {!hasBooks && (
        <button onClick={onAdd} className="button-primary mx-auto mt-5">
          <Plus className="h-4 w-4" /> Add your first book
        </button>
      )}
    </div>
  );
}