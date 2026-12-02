"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";

export function GlobalSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/users?search=${encodeURIComponent(trimmed)}` : "/users");
  };

  return (
    <>
      <form role="search" onSubmit={handleSubmit} className="relative hidden md:block">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search users…"
          aria-label="Search users by name or email"
          className="h-9 w-48 rounded-lg border border-line bg-surface pl-9 pr-8 text-sm text-ink shadow-sm transition-colors placeholder:text-muted/70 focus:border-accent focus:outline-none lg:w-64 [&::-webkit-search-cancel-button]:appearance-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted hover:text-ink"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </form>

      <Link
        href="/users"
        aria-label="Search users"
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-elevated hover:text-ink md:hidden"
      >
        <Search className="h-4 w-4" aria-hidden="true" />
      </Link>
    </>
  );
}
