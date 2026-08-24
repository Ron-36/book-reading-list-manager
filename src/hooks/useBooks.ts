import { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import type { Book, BookFormValues } from "../types/book";

export function useBooks(userId?: string) {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBooks = useCallback(async () => {
    if (!userId) {
      setBooks([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const { data, error } = await supabase
      .from("books")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      setLoading(false);
      throw error;
    }

    setBooks((data ?? []) as Book[]);
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    fetchBooks().catch(console.error);
  }, [fetchBooks]);

  async function createBook(values: BookFormValues) {
    if (!userId) throw new Error("You must be logged in.");

    const { data, error } = await supabase
      .from("books")
      .insert({
        user_id: userId,
        title: values.title.trim(),
        author: values.author.trim(),
        total_pages: values.total_pages,
        current_page: values.current_page,
        genre: values.genre.trim() || null,
        target_finish_date: values.target_finish_date || null,
        status: values.status,
        rating: values.status === "finished" ? values.rating ?? null : null,
      })
      .select()
      .single();

    if (error) throw error;
    setBooks((current) => [data as Book, ...current]);
    return data as Book;
  }

  async function updateBook(id: string, values: BookFormValues) {
    const { data, error } = await supabase
      .from("books")
      .update({
        title: values.title.trim(),
        author: values.author.trim(),
        total_pages: values.total_pages,
        current_page: values.current_page,
        genre: values.genre.trim() || null,
        target_finish_date: values.target_finish_date || null,
        status: values.status,
        rating: values.status === "finished" ? values.rating ?? null : null,
      })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    setBooks((current) =>
      current.map((book) => (book.id === id ? (data as Book) : book))
    );
    return data as Book;
  }

  async function deleteBook(id: string) {
    const { error } = await supabase.from("books").delete().eq("id", id);
    if (error) throw error;
    setBooks((current) => current.filter((book) => book.id !== id));
  }

  return {
    books,
    loading,
    createBook,
    updateBook,
    deleteBook,
    refresh: fetchBooks,
  };
}