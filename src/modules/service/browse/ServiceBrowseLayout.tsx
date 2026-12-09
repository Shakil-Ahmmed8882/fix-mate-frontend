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

  const debouncedSearch = useDebounce(search, 400);

  return (
    <div className="mx-auto flex max-w-[1440px] flex-col px-4 py-10 sm:px-6 md:px-8 lg:px-14">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
          Browse services
        </span>
        <Heading as="h1" className="font-display text-[40px] font-extrabold tracking-[-0.04em]">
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
      />
    </div>
  );
}
