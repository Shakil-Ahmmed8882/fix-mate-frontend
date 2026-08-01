import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TechnicianAvailabilitySlot } from "@/modules/technician/shared/types/technician.types";

interface AvailabilitySlotChipProps {
  slot: TechnicianAvailabilitySlot;
  isSelected?: boolean;
  onClick?: () => void;
  onRemove?: () => void;
}

function formatSlotDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function AvailabilitySlotChip({ slot, isSelected, onClick, onRemove }: AvailabilitySlotChipProps) {
  const sharedClassName = cn(
    "rounded-md border px-3 py-2 text-left text-xs transition-colors",
    isSelected
      ? "border-primary bg-primary/10 text-primary"
      : "border-border bg-background/40 text-card-foreground",
  );

  const content = (
    <>
      <span className="block font-semibold">{formatSlotDate(slot.date)}</span>
      <span className="block text-muted-foreground">
        {slot.startTime.display}–{slot.endTime.display}
      </span>
    </>
  );

  if (onRemove) {
    return (
      <div className={cn(sharedClassName, "flex items-start justify-between gap-2")}>
        <div>{content}</div>
        <button
          type="button"
          onClick={onRemove}
          aria-label="Remove slot"
          className="cursor-pointer text-muted-foreground transition-colors hover:text-danger"
        >
          <X className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    );
  }

  if (!onClick) {
    return <div className={sharedClassName}>{content}</div>;
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isSelected}
      className={cn(sharedClassName, "cursor-pointer", !isSelected && "hover:border-primary/40")}
    >
      {content}
    </button>
  );
}
