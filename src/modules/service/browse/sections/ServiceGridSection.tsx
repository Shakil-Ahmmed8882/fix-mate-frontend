"use client";

import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { InfiniteScrollProvider } from "@/design-system/pagination/infinite-scroll/provider/InfiniteScrollProvider";
import { InfiniteScrollRenderer } from "@/design-system/pagination/infinite-scroll/ui/InfiniteScrollRenderer";
import { ServiceCard } from "../components/ServiceCard";
import { ServiceCardSkeleton } from "../components/ServiceCardSkeleton";
import { useServiceListQuery } from "../services/queries/service.service.hooks";

const PAGE_SIZE = 6;

interface ServiceGridSectionProps {
  search: string;
  categoryId: string;
  minPrice: string;
  maxPrice: string;
}

export function ServiceGridSection({ search, categoryId, minPrice, maxPrice }: ServiceGridSectionProps) {
  const query = useServiceListQuery({
    limit: PAGE_SIZE,
    categoryId,
    searchTerm: search,
  });

  const allServices = query.data?.pages.flatMap((page) => page.data) ?? [];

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
      <CustomSuspense isLoading={query.isPending} fallback={<ServiceCardSkeleton length={PAGE_SIZE} />}>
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
            <InfiniteScrollProvider query={query}>
              <InfiniteScrollRenderer paginationSkeleton={<ServiceCardSkeleton length={3} />}>
                <ul className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 xl:grid-cols-3">
                  {services.map((service, index) => (
                    <ServiceCard key={service.id} service={service} number={index + 1} />
                  ))}
                </ul>
              </InfiniteScrollRenderer>
            </InfiniteScrollProvider>
          </NoResultFoundWrapper>
        )}
      </CustomSuspense>
    </SectionErrorBoundary>
  );
}
