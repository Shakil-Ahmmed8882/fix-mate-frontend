import type { ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";

interface StampConfirmationProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export function StampConfirmation({ title, description, children }: StampConfirmationProps) {
  return (
    <div className="flex flex-col items-center py-2 text-center">
      <span
        className="flex size-14 items-center justify-center rounded-full border-2 border-success text-success motion-safe:[animation:stamp-in_0.5s_ease-out]"
        aria-hidden="true"
      >
        <CheckCircle2 className="size-7" />
      </span>
      <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      <p className="mt-2 max-w-[32ch] text-sm text-muted-foreground">{description}</p>
      {children && <div className="mt-6 w-full">{children}</div>}
    </div>
  );
}
