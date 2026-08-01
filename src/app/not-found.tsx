import Link from "next/link";
import { CompassIcon } from "lucide-react";
import { baseButtonVariants } from "@/design-system/button/button.variants";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <span className="flex size-14 items-center justify-center rounded-full border-2 border-border text-muted-foreground">
        <CompassIcon className="size-7" aria-hidden="true" />
      </span>
      <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">
        Page not found
      </h1>
      <p className="max-w-[40ch] text-sm text-muted-foreground">
        This page doesn&apos;t exist, or you don&apos;t have access to it.
      </p>
      <Link href="/" className={cn(baseButtonVariants(), "mt-2")}>
        Back to home
      </Link>
    </div>
  );
}
