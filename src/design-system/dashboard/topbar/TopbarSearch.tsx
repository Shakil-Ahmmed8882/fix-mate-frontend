"use client";

import { Search } from "lucide-react";

interface TopbarSearchProps {
  placeholder?: string;
}

export function TopbarSearch({ placeholder = "Search" }: TopbarSearchProps) {
  return (
    <label className="relative hidden w-full max-w-xs items-center sm:flex">
      <Search className="pointer-events-none absolute left-3 size-4 text-muted-foreground" aria-hidden="true" />
      <input
        type="search"
        placeholder={placeholder}
        className="w-full rounded-pill border border-border bg-muted/60 py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      />
    </label>
  );
}
