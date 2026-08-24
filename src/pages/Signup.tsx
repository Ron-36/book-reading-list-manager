import { BookOpen } from "lucide-react";
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";
import { Spotlight } from "../components/ui/Spotlight";

export function Signup() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!loading && user) return <Navigate to="/books" replace />;

  async function submit(event: React.FormEvent) {
    event.preventDefault();

    if (password !== confirm) {
      toast.error("Passwords do not match.");
      return;
    }

    setSubmitting(true);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) toast.error(error.message);
    else if (data.session) {
      toast.success("Account created!");
      navigate("/books");
    } else {
      toast.success("Account created. Check your email to confirm.");
      navigate("/login");
    }

    setSubmitting(false);
  }

  return (
    <Spotlight className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="relative mx-auto flex min-h-screen w-full max-w-md items-center px-4 py-10">
        <div className="w-full rounded-3xl border border-zinc-200 bg-white/90 p-6 shadow-xl backdrop-blur-xl sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/90">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950">
              <BookOpen className="h-6 w-6" />
            </div>
            <h1 className="text-2xl font-bold">Create your account</h1>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              Start building your personal library.
            </p>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-medium">Email</span>
              <input className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium">Password</span>
              <input className="input" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium">Confirm password</span>
              <input className="input" type="password" required minLength={6} value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Repeat your password" />
            </label>

            <button disabled={submitting} className="button-primary w-full">
              {submitting ? "Creating..." : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-zinc-500">
            Already have an account?{" "}
            <Link className="font-semibold text-zinc-950 dark:text-white" to="/login">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </Spotlight>
  );
}