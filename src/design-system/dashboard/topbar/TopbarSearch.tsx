"use client";

import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface TopbarSearchProps {
  placeholder?: string;
  wide?: boolean;
}

export function TopbarSearch({ placeholder = "Search", wide = false }: TopbarSearchProps) {
  return (
    <label className={cn("relative hidden w-full items-center sm:flex", wide && "max-w-[340px]", !wide && "max-w-xs")}>
      <Search className="pointer-events-none absolute left-3 size-4 text-muted-foreground" aria-hidden="true" />
      <input
        type="search"
        placeholder={placeholder}
        className="w-full rounded-pill border border-field-border bg-field py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      />
    </label>
  );
}
