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
    <div className="mt-[22px] mb-[26px] flex w-full flex-wrap items-center gap-3.5 rounded-[10px] bg-field p-3 sm:px-4">
      <div className="relative w-full sm:w-[460px] sm:shrink-0">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          type="text"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search services, e.g. sink repair"
          className="h-12 w-full rounded-[10px] border border-field-border bg-field pl-12 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      <div className="order-3 flex items-center gap-2 sm:order-3">
        <input
          type="number"
          min={0}
          inputMode="decimal"
          value={minPrice}
          onChange={(event) => onMinPriceChange(event.target.value)}
          placeholder="Min price"
          aria-label="Minimum price"
          className="h-10 w-[96px] rounded-md border border-field-border bg-field px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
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
          className="h-10 w-[96px] rounded-md border border-field-border bg-field px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {categoryQuery.isPending ? (
        <CategoryPillsSkeleton />
      ) : (
        <ul className="order-2 flex flex-wrap gap-2 sm:order-2">
          <li>
            <button
              type="button"
              onClick={() => onCategoryChange("")}
              aria-pressed={categoryId === ""}
              className={cn(
                "cursor-pointer rounded-pill border px-3.5 py-[7px] text-xs font-semibold transition-colors",
                categoryId === ""
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-field-border bg-field text-muted-foreground hover:border-primary/40 hover:text-foreground",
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
                    "cursor-pointer rounded-pill border px-3.5 py-[7px] text-xs font-semibold transition-colors",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-field-border bg-field text-muted-foreground hover:border-primary/40 hover:text-foreground",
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
    <ul className="order-2 flex flex-wrap gap-2 sm:order-2" aria-hidden="true">
      {CATEGORY_PILL_WIDTHS.map((width, index) => (
        <li key={index}>
          <BaseSkeleton className={cn("h-7 rounded-pill", width)} />
        </li>
      ))}
    </ul>
  );
}
