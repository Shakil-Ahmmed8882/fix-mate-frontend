"use client";

import { Tags } from "lucide-react";
import { DashboardDataTable } from "@/design-system/dashboard/DashboardDataTable";
import { DashboardKpiStrip } from "@/design-system/dashboard/DashboardKpiStrip";
import { DashboardPageHeader } from "@/design-system/dashboard/DashboardPageHeader";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";
import type { Category } from "@/modules/service/shared/types/service.types";
import { AddCategoryModal } from "../components/AddCategoryModal";
import { useAdminCategoryListQuery } from "../services/queries/admin-category.service.hooks";

export function AdminCategoriesSection() {
  const query = useAdminCategoryListQuery();
  const categories = query.data ?? [];
  const describedCount = categories.filter((category) => Boolean(category.description.trim())).length;
  const undescribedCount = categories.length - describedCount;

  return (
    <SectionErrorBoundary sectionName="Categories">
      <div className="flex flex-col gap-5">
        <DashboardPageHeader title="Categories" subtitle="Groups customers browse by" action={<AddCategoryModal />} />
        {!query.data ? <BaseSkeleton className="h-28 w-full rounded-card" /> : <DashboardKpiStrip items={[
          { label: "Categories", value: categories.length.toLocaleString(), icon: <Tags className="size-4" aria-hidden="true" /> },
          { label: "With descriptions", value: describedCount.toLocaleString(), icon: <Tags className="size-4" aria-hidden="true" /> },
          { label: "Without descriptions", value: undescribedCount.toLocaleString(), icon: <Tags className="size-4" aria-hidden="true" /> },
        ]} />}

        <CustomSuspense isLoading={query.isPending} fallback={<BaseSkeleton className="h-80 w-full rounded-card" />}>
          {query.error ? (
            <NoResultFoundWrapper data={[]} title="Couldn't load categories" message={query.error.message} onRetry={() => query.refetch()}>
              {null}
            </NoResultFoundWrapper>
          ) : (
            <NoResultFoundWrapper data={categories} icon={<Tags className="size-9" aria-hidden="true" />} title="No categories yet" message="Create your first service category to start organizing offerings.">
              <CategoriesTable categories={categories} />
            </NoResultFoundWrapper>
          )}
        </CustomSuspense>
      </div>
    </SectionErrorBoundary>
  );
}

function CategoriesTable({ categories }: { categories: Category[] }) {
  return (
    <>
      <div className="flex flex-col gap-3 md:hidden">
        {categories.map((category) => <CategoryCard key={category.id} category={category} />)}
      </div>
      <div className="hidden md:block">
        <DashboardDataTable>
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50 text-left font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Description</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category) => (
                <tr key={category.id} className="border-b border-border/70 transition-colors last:border-0 hover:bg-muted/30">
                  <td className="px-5 py-3 font-semibold text-card-foreground">{category.name}</td>
                  <td className="px-5 py-3 text-muted-foreground">{category.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </DashboardDataTable>
      </div>
    </>
  );
}

function CategoryCard({ category }: { category: Category }) {
  return (
    <article className="rounded-card border border-border bg-card p-4 shadow-card">
      <h2 className="font-semibold text-card-foreground">{category.name}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{category.description}</p>
    </article>
  );
}
