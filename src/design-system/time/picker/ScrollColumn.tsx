"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type ScrollColumnProps<T extends string> = {
  label: string;
  items: readonly T[];
  selected: T;
  onSelect: (value: T) => void;
  closeOnSelect?: boolean;
  onClose?: () => void;
};

/** One scrollable column of the time picker; auto-centers the selected item. */
export function ScrollColumn<T extends string>(props: ScrollColumnProps<T>) {
  const { label, items, selected, onSelect, closeOnSelect = false, onClose } = props;

  const selectedRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const element = selectedRef.current;
    const scroller = element?.parentElement;
    if (!element || !scroller) return;

    scroller.scrollTo({
      top: element.offsetTop - scroller.clientHeight / 2 + element.clientHeight / 2,
      behavior: "smooth",
    });
  }, [selected]);

  return (
    <div className="flex flex-1 flex-col gap-1">
      <span className="px-1 text-center text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </span>

      <div className="h-44 overflow-y-auto rounded-lg border border-border">
        {items.map((item) => {
          const isSelected = item === selected;

          return (
            <button
              key={item}
              ref={isSelected ? selectedRef : undefined}
              type="button"
              onClick={() => {
                onSelect(item);
                if (closeOnSelect) onClose?.();
              }}
              className={cn(
                "w-full cursor-pointer py-2 text-center text-sm transition-colors",
                isSelected
                  ? "bg-primary font-semibold text-primary-foreground"
                  : "text-foreground hover:bg-muted",
              )}
            >
              {item}
            </button>
          );
        })}
      </div>
    </div>
  );
}
