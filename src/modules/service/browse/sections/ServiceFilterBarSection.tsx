"use client";

import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";
import { useCategoryListQuery } from "../services/queries/service.service.hooks";

interface ServiceFilterBarSectionProps {
  search: string;
  onSearchChange: (value: string) => void;
  categoryId: string;
  onCategoryChange: (value: string) => void;
  minPrice: string;
  onMinPriceChange: (value: string) => void;
  maxPrice: string;
  onMaxPriceChange: (value: string) => void;
}

export function ServiceFilterBarSection(props: ServiceFilterBarSectionProps) {
  const {
    search,
    onSearchChange,
    categoryId,
    onCategoryChange,
    minPrice,
    onMinPriceChange,
    maxPrice,
    onMaxPriceChange,
  } = props;
  const categoryQuery = useCategoryListQuery();
  const categories = categoryQuery.data?.data ?? [];

  return (
    <div className="flex flex-col gap-4 rounded-card border border-border bg-card p-4 shadow-card sm:p-5">
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          type="text"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search services, e.g. sink repair"
          className="h-11 w-full rounded-md border border-border bg-input pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          type="number"
          min={0}
          inputMode="decimal"
          value={minPrice}
          onChange={(event) => onMinPriceChange(event.target.value)}
          placeholder="Min price"
          aria-label="Minimum price"
          className="h-10 w-full max-w-32 rounded-md border border-border bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <span className="text-sm text-muted-foreground">–</span>
        <input
          type="number"
          min={0}
          inputMode="decimal"
          value={maxPrice}
          onChange={(event) => onMaxPriceChange(event.target.value)}
          placeholder="Max price"
          aria-label="Maximum price"
          className="h-10 w-full max-w-32 rounded-md border border-border bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <span className="text-xs text-muted-foreground">Filters this page only</span>
      </div>

      {categoryQuery.isPending ? (
        <CategoryPillsSkeleton />
      ) : (
        <ul className="flex flex-wrap gap-2">
          <li>
            <button
              type="button"
              onClick={() => onCategoryChange("")}
              aria-pressed={categoryId === ""}
              className={cn(
                "cursor-pointer rounded-pill border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                categoryId === ""
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-muted text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              All categories
            </button>
          </li>
          {categories.map((category) => {
            const isActive = category.id === categoryId;

            return (
              <li key={category.id}>
                <button
                  type="button"
                  onClick={() => onCategoryChange(category.id)}
                  aria-pressed={isActive}
                  className={cn(
                    "cursor-pointer rounded-pill border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-muted text-muted-foreground hover:border-primary/40 hover:text-foreground",
                  )}
                >
                  {category.name}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

const CATEGORY_PILL_WIDTHS = ["w-28", "w-24", "w-32", "w-20", "w-28"];

function CategoryPillsSkeleton() {
  return (
    <ul className="flex flex-wrap gap-2" aria-hidden="true">
      {CATEGORY_PILL_WIDTHS.map((width, index) => (
        <li key={index}>
          <BaseSkeleton className={cn("h-7 rounded-pill", width)} />
        </li>
      ))}
    </ul>
  );
}
