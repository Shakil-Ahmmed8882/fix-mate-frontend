"use client";

import { useState } from "react";
import { Heading } from "@/design-system/typography/Heading";
import { useDebounce } from "@/design-system/hook/useDebounce";
import { ServiceFilterBarSection } from "./sections/ServiceFilterBarSection";
import { ServiceGridSection } from "./sections/ServiceGridSection";

export function ServiceBrowseLayout() {
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(search, 400);

  const [appliedFilters, setAppliedFilters] = useState({
    search: debouncedSearch,
    categoryId,
  });
  const filtersChanged =
    appliedFilters.search !== debouncedSearch || appliedFilters.categoryId !== categoryId;

  if (filtersChanged) {
    setAppliedFilters({ search: debouncedSearch, categoryId });
    setPage(1);
  }

  return (
    <div className="mx-auto flex max-w-360 flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
          Browse services
        </span>
        <Heading as="h1" className="font-display">
          Find the right pro for the job.
        </Heading>
        <p className="max-w-2xl text-muted-foreground">
          Filter by trade, compare listings, then book a slot in a few taps.
        </p>
      </div>

      <ServiceFilterBarSection
        search={search}
        onSearchChange={setSearch}
        categoryId={categoryId}
        onCategoryChange={setCategoryId}
        minPrice={minPrice}
        onMinPriceChange={setMinPrice}
        maxPrice={maxPrice}
        onMaxPriceChange={setMaxPrice}
      />

      <ServiceGridSection
        search={debouncedSearch}
        categoryId={categoryId}
        minPrice={minPrice}
        maxPrice={maxPrice}
        page={page}
        onPageChange={setPage}
      />
    </div>
  );
}
