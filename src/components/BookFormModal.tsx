import { X } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Book, BookFormValues } from "../types/book";

const schema = z
  .object({
    title: z.string().trim().min(1, "Title is required"),
    author: z.string().trim().min(1, "Author name is required"),
    total_pages: z.coerce.number().int().positive("Total pages must be greater than 0"),
    current_page: z.coerce.number().int().min(0, "Current page cannot be negative"),
    genre: z.string().optional(),
    target_finish_date: z.string().optional(),
    status: z.enum(["to_read", "in_progress", "finished"]),
    rating: z.coerce.number().int().min(1).max(5).optional().nullable(),
  })
  .refine((data) => data.current_page <= data.total_pages, {
    message: "Current page cannot exceed total pages",
    path: ["current_page"],
  })
  .refine((data) => data.status !== "finished" || data.current_page === data.total_pages, {
    message: "Finished books must be at the final page",
    path: ["current_page"],
  })
  .refine((data) => data.status !== "finished" || !!data.rating, {
    message: "Please give a finished book a rating",
    path: ["rating"],
  });

interface Props {
  open: boolean;
  book?: Book | null;
  onClose: () => void;
  onSubmit: (values: BookFormValues) => Promise<void>;
}

export function BookFormModal({ open, book, onClose, onSubmit }: Props) {
  const editing = Boolean(book);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookFormValues>({
    resolver: zodResolver(schema) as never,
    defaultValues: {
      title: "",
      author: "",
      total_pages: 1,
      current_page: 0,
      genre: "",
      target_finish_date: "",
      status: "to_read",
      rating: null,
    },
  });

  const status = watch("status");

  useEffect(() => {
    if (!open) return;

    reset(
      book
        ? {
            title: book.title,
            author: book.author,
            total_pages: book.total_pages,
            current_page: book.current_page,
            genre: book.genre ?? "",
            target_finish_date: book.target_finish_date ?? "",
            status: book.status,
            rating: book.rating,
          }
        : {
            title: "",
            author: "",
            total_pages: 1,
            current_page: 0,
            genre: "",
            target_finish_date: "",
            status: "to_read",
            rating: null,
          }
    );
  }, [open, book, reset]);

  if (!open) return null;

  async function submit(values: BookFormValues) {
    await onSubmit(values);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm">
      <div className="my-8 w-full max-w-2xl rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center justify-between border-b border-zinc-200 p-5 dark:border-zinc-800">
          <div>
            <h2 className="text-lg font-semibold">{editing ? "Edit book" : "Add a book"}</h2>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Keep your reading plan up to date.
            </p>
          </div>
          <button onClick={onClose} className="rounded-lg p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(submit)} className="space-y-5 p-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Title" error={errors.title?.message}>
              <input {...register("title")} placeholder="Atomic Habits" className="input" />
            </Field>

            <Field label="Author" error={errors.author?.message}>
              <input {...register("author")} placeholder="James Clear" className="input" />
            </Field>

            <Field label="Total pages" error={errors.total_pages?.message}>
              <input {...register("total_pages")} type="number" min="1" className="input" />
            </Field>

            <Field label="Current page" error={errors.current_page?.message}>
              <input {...register("current_page")} type="number" min="0" className="input" />
            </Field>

            <Field label="Genre">
              <input {...register("genre")} placeholder="Self-help" className="input" />
            </Field>

            <Field label="Target finish date">
              <input {...register("target_finish_date")} type="date" className="input" />
            </Field>

            <Field label="Status" error={errors.status?.message}>
              <select {...register("status")} className="input">
                <option value="to_read">To Read</option>
                <option value="in_progress">In Progress</option>
                <option value="finished">Finished</option>
              </select>
            </Field>

            {status === "finished" && (
              <Field label="Rating" error={errors.rating?.message}>
                <select {...register("rating")} className="input">
                  <option value="">Choose rating</option>
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <option key={rating} value={rating}>
                      {rating} / 5
                    </option>
                  ))}
                </select>
              </Field>
            )}
          </div>

          <div className="flex flex-col-reverse gap-2 border-t border-zinc-200 pt-5 sm:flex-row sm:justify-end dark:border-zinc-800">
            <button type="button" onClick={onClose} className="button-secondary">
              Cancel
            </button>
            <button disabled={isSubmitting} className="button-primary">
              {isSubmitting ? "Saving..." : editing ? "Save changes" : "Add book"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}