import { Star, MessageSquareOff } from "lucide-react";
import { Heading } from "@/design-system/typography/Heading";
import { BaseAvatar } from "@/design-system/image/variation/avatar/BaseAvatar";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { cn } from "@/lib/utils";
import type { TechnicianDetail } from "@/modules/technician/shared/types/technician.types";

interface ReviewsSectionProps {
  technician: TechnicianDetail;
}

function ReviewStars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={cn(
            "size-3.5",
            index < rating ? "fill-warning text-warning" : "fill-transparent text-muted-foreground",
          )}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function ReviewsSection({ technician }: ReviewsSectionProps) {
  const reviews = technician.reviewsReceived;
  const averageRating =
    reviews.length > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
      : null;

  return (
    <section className="flex flex-col gap-4 rounded-card border border-border bg-card p-6 shadow-card">
      <div className="flex items-center justify-between">
        <Heading as="h2" className="font-display text-lg font-semibold tracking-tight">
          Reviews
        </Heading>
        {averageRating !== null && (
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-card-foreground">
            <Star className="size-4 fill-warning text-warning" aria-hidden="true" />
            {averageRating.toFixed(1)}
            <span className="font-normal text-muted-foreground">({reviews.length})</span>
          </span>
        )}
      </div>

      <NoResultFoundWrapper
        data={reviews}
        icon={<MessageSquareOff className="size-9" aria-hidden="true" />}
        title="No reviews yet"
        message="This technician hasn't completed a reviewed job yet."
        className="py-8"
      >
        <ul className="flex flex-col gap-5">
          {reviews.map((review) => (
            <li key={review.id} className="flex flex-col gap-2 border-b border-border pb-5 last:border-0 last:pb-0">
              <div className="flex items-center gap-3">
                <BaseAvatar name={review.customer?.name ?? "Customer"} size="sm" />
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-sm font-semibold text-card-foreground">
                    {review.customer?.name ?? "FixMate customer"}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {new Date(review.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <ReviewStars rating={review.rating} />
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{review.comment}</p>
            </li>
          ))}
        </ul>
      </NoResultFoundWrapper>
    </section>
  );
}
