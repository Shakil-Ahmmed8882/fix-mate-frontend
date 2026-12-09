import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";

interface ServiceCardSkeletonProps {
  length?: number;
}

export function ServiceCardSkeleton({ length = 3 }: ServiceCardSkeletonProps) {
  return (
    <ul className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 xl:grid-cols-3" aria-hidden="true">
      {Array.from({ length }).map((_, index) => (
        <li key={index} className="rounded-[10px] border border-border bg-card">
          <div className="flex justify-between border-b border-border px-5 py-3">
            <BaseSkeleton className="h-3 w-14" />
            <BaseSkeleton className="h-3 w-16" />
          </div>
          <div className="h-[90px] px-5 pt-[18px]">
            <BaseSkeleton className="h-5 w-2/3" />
            <BaseSkeleton className="mt-1 h-4 w-3/4" />
            <div className="mt-2 flex gap-1.5">
              <BaseSkeleton className="h-5 w-14 rounded-pill" />
              <BaseSkeleton className="h-5 w-16 rounded-pill" />
              <BaseSkeleton className="h-5 w-12 rounded-pill" />
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-dashed border-chart-axis px-5 py-4">
            <div className="flex items-center gap-2.5">
              <BaseSkeleton className="size-[30px] rounded-full" />
              <div>
                <BaseSkeleton className="h-4 w-24" />
                <BaseSkeleton className="mt-1 h-3 w-12" />
              </div>
            </div>
            <BaseSkeleton className="h-[34px] w-[62px] rounded-lg" />
          </div>
        </li>
      ))}
    </ul>
  );
}
