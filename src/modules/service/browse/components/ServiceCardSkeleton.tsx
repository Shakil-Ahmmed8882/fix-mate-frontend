import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";

interface ServiceCardSkeletonProps {
  length?: number;
}

export function ServiceCardSkeleton({ length = 3 }: ServiceCardSkeletonProps) {
  return (
    <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length }).map((_, index) => (
        <li key={index} className="flex flex-col gap-4 rounded-card border border-border bg-card p-5 shadow-card">
          <div className="flex flex-col gap-2">
            <BaseSkeleton className="h-5 w-24 rounded-pill" />
            <BaseSkeleton className="h-5 w-2/3" />
          </div>
          <BaseSkeleton className="h-3 w-full" />
          <BaseSkeleton className="h-3 w-4/5" />
          <div className="mt-auto flex items-center gap-3 border-t border-border pt-4">
            <BaseSkeleton className="size-10 rounded-full" />
            <div className="flex flex-1 flex-col gap-2">
              <BaseSkeleton className="h-3 w-1/2" />
              <BaseSkeleton className="h-3 w-1/3" />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
