"use client";

import { Tags } from "lucide-react";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { AddCategoryModal } from "../components/AddCategoryModal";
import { AdminUsersTableSkeleton } from "../components/AdminUsersTableSkeleton";
import { useAdminCategoryListQuery } from "../services/queries/admin-category.service.hooks";

interface AdminCategoriesSectionProps {
  accessToken: string | null;
}

export function AdminCategoriesSection({ accessToken }: AdminCategoriesSectionProps) {
  const query = useAdminCategoryListQuery(accessToken);
  const categories = query.data ?? [];

  return (
    <SectionErrorBoundary sectionName="Categories">
      <section className="flex flex-col gap-5 rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="font-display text-lg font-semibold tracking-tight text-card-foreground">
              Service categories
            </h3>
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {categories.length} total
            </span>
          </div>
          <AddCategoryModal accessToken={accessToken ?? ""} />
        </div>

        <CustomSuspense isLoading={query.isPending} fallback={<AdminUsersTableSkeleton length={5} columns={2} />}>
          {query.error ? (
            <NoResultFoundWrapper
              data={[]}
              title="Couldn't load categories"
              message={query.error.message}
              onRetry={() => query.refetch()}
            >
              {null}
            </NoResultFoundWrapper>
          ) : (
            <NoResultFoundWrapper
              data={categories}
              icon={<Tags className="size-9" aria-hidden="true" />}
              title="No categories yet"
              message="Create your first service category to start organizing offerings."
            >
              <div className="overflow-x-auto">
                <table className="w-full min-w-150 border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                      <th className="py-2.5 pr-4 font-medium">Category</th>
                      <th className="py-2.5 pl-4 font-medium">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {categories.map((category) => (
                      <tr key={category.id} className="border-b border-border/60 last:border-0">
                        <td className="py-3 pr-4 font-medium text-card-foreground">{category.name}</td>
                        <td className="py-3 pl-4 text-muted-foreground">{category.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </NoResultFoundWrapper>
          )}
        </CustomSuspense>
      </section>
    </SectionErrorBoundary>
  );
}
