"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import { Star } from "lucide-react";
import { z } from "zod";
import { Label } from "@/components/ui/label";
import { BaseButton } from "@/design-system/button/BaseButton";
import { ShowIf } from "@/design-system/guard/ShowIf";
import { MultipageModal } from "@/design-system/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/design-system/modal/multipage-modal/provider/MultipageModalContext";
import { Modal_Keys, successErrorModalPages } from "@/design-system/modal/multipage-modal/variations/successError";
import { cn } from "@/lib/utils";
import { useCreateReviewMutation } from "@/modules/review/customer/services/mutations/customer-review.service.hooks";

const reviewFormSchema = z.object({
  rating: z.number().min(1, "Pick a rating").max(5),
  comment: z.string().min(1, "Tell us how it went"),
});

const RATING_SLOTS = [1, 2, 3, 4, 5];

interface LeaveReviewModalProps {
  bookingId: string;
  accessToken: string;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LeaveReviewModal({
  bookingId,
  accessToken,
  isOpen,
  onOpenChange,
}: LeaveReviewModalProps) {
  return (
    <MultipageModal
      open={isOpen}
      onOpenChange={onOpenChange}
      initialPageId="review-form"
      overlayDismiss="always"
    >
      <MultipageModal.Page id="review-form" maxWidth="max-w-[480px]">
        <ReviewForm bookingId={bookingId} accessToken={accessToken} />
      </MultipageModal.Page>

      {successErrorModalPages()}
    </MultipageModal>
  );
}

function ReviewForm({ bookingId, accessToken }: Omit<LeaveReviewModalProps, "isOpen" | "onOpenChange">) {
  const { close, goTo } = useMultipageModalSelector();
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const mutation = useCreateReviewMutation();

  const form = useForm({
    defaultValues: { rating: 0, comment: "" },
    validators: { onSubmit: reviewFormSchema },
    onSubmit: async ({ value }) => {
      try {
        await mutation.mutateAsync({ bookingId, rating: value.rating, comment: value.comment, accessToken });
        goTo(Modal_Keys.success, { title: "Review submitted" });
      } catch (error) {
        goTo(Modal_Keys.error, { message: (error as Error).message });
      }
    },
  });

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        form.handleSubmit();
      }}
      noValidate
      className="flex flex-col gap-5"
    >
      <div>
        <h2 className="font-display text-xl font-semibold tracking-tight text-card-foreground">
          Leave a review
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Let the technician and other customers know how it went.
        </p>
      </div>

      <form.Field name="rating">
        {(field) => (
          <div className="flex flex-col gap-1.5">
            <Label>Rating</Label>
            <div className="flex items-center gap-1" onMouseLeave={() => setHoveredRating(null)}>
              {RATING_SLOTS.map((slot) => {
                const isFilled = slot <= (hoveredRating ?? field.state.value);

                return (
                  <button
                    key={slot}
                    type="button"
                    aria-label={`${slot} star${slot > 1 ? "s" : ""}`}
                    onMouseEnter={() => setHoveredRating(slot)}
                    onClick={() => field.handleChange(slot)}
                    className="cursor-pointer p-0.5"
                  >
                    <Star
                      className={cn(
                        "size-6",
                        isFilled ? "fill-warning text-warning" : "text-muted-foreground/40",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
            <ShowIf condition={field.state.meta.errors.length > 0}>
              <p className="text-xs text-danger">{field.state.meta.errors[0]?.message}</p>
            </ShowIf>
          </div>
        )}
      </form.Field>

      <form.Field name="comment">
        {(field) => (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={field.name}>Comment</Label>
            <textarea
              id={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
              rows={4}
              placeholder="Fixed the leak fast, very professional"
              className="w-full resize-none rounded-md border border-border bg-input px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <ShowIf condition={field.state.meta.errors.length > 0}>
              <p className="text-xs text-danger">{field.state.meta.errors[0]?.message}</p>
            </ShowIf>
          </div>
        )}
      </form.Field>

      <div className="flex items-center justify-end gap-3">
        <BaseButton type="button" intent="outline" onClick={close} disabled={mutation.isPending}>
          Cancel
        </BaseButton>
        <BaseButton type="submit" isLoading={mutation.isPending}>
          Submit review
        </BaseButton>
      </div>
    </form>
  );
}
