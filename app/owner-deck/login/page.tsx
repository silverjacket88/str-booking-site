"use client";

import { useState, Suspense, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/owner-deck";

  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/owner-deck-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        setError("That password didn't work - double check and try again.");
        return;
      }
      router.push(next);
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6 py-20">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-lg border border-line bg-paper p-8 text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-forest">
          Alderford Homes
        </p>
        <h1 className="mt-2 font-display text-2xl tracking-tight text-ink">
          Owner Presentation
        </h1>
        <p className="mt-2 text-sm text-ink-soft">
          Enter the password you were given to view this presentation.
        </p>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          autoFocus
          className="mt-6 w-full rounded-lg border border-line bg-cream px-4 py-2.5 text-sm text-ink outline-none focus:border-forest"
        />
        {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
        <button
          type="submit"
          disabled={submitting || !password}
          className="mt-4 w-full rounded-full bg-forest px-7 py-2.5 text-sm font-medium text-cream hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-40"
        >
          {submitting ? "Checking..." : "View presentation"}
        </button>
      </form>
    </div>
  );
}

export default function OwnerDeckLoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
