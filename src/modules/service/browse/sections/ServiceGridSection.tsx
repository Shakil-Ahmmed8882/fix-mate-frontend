"use client";

import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { Pagination } from "@/design-system/pagination/offset/Pagination";
import { ServiceCard } from "../components/ServiceCard";
import { ServiceCardSkeleton } from "../components/ServiceCardSkeleton";
import { useServiceListQuery } from "../services/queries/service.service.hooks";

const PAGE_SIZE = 3;

interface ServiceGridSectionProps {
  search: string;
  categoryId: string;
  minPrice: string;
  maxPrice: string;
  page: number;
  onPageChange: (page: number) => void;
}

export function ServiceGridSection({
  search,
  categoryId,
  minPrice,
  maxPrice,
  page,
  onPageChange,
}: ServiceGridSectionProps) {
  const query = useServiceListQuery({
    page,
    limit: PAGE_SIZE,
    categoryId,
    searchTerm: search,
  });

  const allServices = query.data?.data ?? [];
  const totalPages = query.data?.meta.totalPage ?? 1;

  const min = minPrice ? Number(minPrice) : undefined;
  const max = maxPrice ? Number(maxPrice) : undefined;
  const hasPriceFilter = min !== undefined || max !== undefined;

  const services = hasPriceFilter
    ? allServices.filter((service) => {
        const price = Number(service.price);
        if (min !== undefined && price < min) return false;
        if (max !== undefined && price > max) return false;
        return true;
      })
    : allServices;

  return (
    <SectionErrorBoundary sectionName="Service Grid">
      <CustomSuspense isLoading={query.isFetching} fallback={<ServiceCardSkeleton length={PAGE_SIZE} />}>
        {query.error ? (
          <NoResultFoundWrapper
            data={[]}
            title="Couldn't load services"
            message={query.error.message}
            onRetry={() => query.refetch()}
          >
            {null}
          </NoResultFoundWrapper>
        ) : (
          <NoResultFoundWrapper
            data={services}
            title="No services found"
            message={hasPriceFilter ? "No results in this price range on the current page." : undefined}
          >
            <div className="flex flex-col gap-6">
              <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {services.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </ul>

              <Pagination currentPage={page} totalPages={totalPages} onPageChange={onPageChange} />
            </div>
          </NoResultFoundWrapper>
        )}
      </CustomSuspense>
    </SectionErrorBoundary>
  );
}
