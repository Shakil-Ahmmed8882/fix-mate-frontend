import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";

interface BookingTableSkeletonProps {
  length?: number;
  columns?: number;
}

export function BookingTableSkeleton({ length = 5, columns = 6 }: BookingTableSkeletonProps) {
  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length }).map((_, rowIndex) => (
        <div key={rowIndex} className="flex items-center gap-4 border-b border-border/60 pb-3">
          {Array.from({ length: columns }).map((__, colIndex) => (
            <BaseSkeleton key={colIndex} className="h-4 flex-1" />
          ))}
        </div>
      ))}
    </div>
  );
}
