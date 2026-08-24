export type BookStatus = "to_read" | "in_progress" | "finished";

export interface Book {
  id: string;
  user_id: string;
  title: string;
  author: string;
  total_pages: number;
  current_page: number;
  genre: string | null;
  target_finish_date: string | null;
  status: BookStatus;
  rating: number | null;
  created_at: string;
  updated_at: string;
}

export interface BookFormValues {
  title: string;
  author: string;
  total_pages: number;
  current_page: number;
  genre: string;
  target_finish_date: string;
  status: BookStatus;
  rating?: number | null;
}