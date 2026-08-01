"use client";

import { Component, type ReactNode, type ErrorInfo } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

// =============================================================================
// SectionErrorBoundary
//
// Catches render/runtime errors scoped to a single page section so the rest of
// the page keeps rendering.
//
//   <SectionErrorBoundary sectionName="Order List">
//     <OrderListSection />
//   </SectionErrorBoundary>
//
// Rule: every independent section in a page layout is wrapped in this.
// =============================================================================

interface SectionErrorBoundaryProps {
  children: ReactNode;
  /** Replace the default fallback entirely. */
  fallback?: ReactNode;
  /** Label shown in the fallback so users know which section failed. */
  sectionName?: string;
  className?: string;
}

interface SectionErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class SectionErrorBoundary extends Component<
  SectionErrorBoundaryProps,
  SectionErrorBoundaryState
> {
  constructor(props: SectionErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): SectionErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    // Forward to an error-reporting service here (Sentry, Datadog, ...).
    if (process.env.NODE_ENV === "development") {
      console.error(
        `[SectionErrorBoundary] "${this.props.sectionName ?? "Section"}" crashed.`,
        "\nError:",
        error.message,
        "\nComponent stack:",
        info.componentStack,
      );
    }
  }

  private handleRetry = (): void => {
    this.setState({ hasError: false, error: null });
  };

  render(): ReactNode {
    if (!this.state.hasError) return this.props.children;
    if (this.props.fallback !== undefined) return this.props.fallback;

    return (
      <SectionErrorFallback
        sectionName={this.props.sectionName}
        error={this.state.error}
        onRetry={this.handleRetry}
        className={this.props.className}
      />
    );
  }
}

// ── Default inline fallback ───────────────────────────────────────────────────
// Compact by design: signals "this section failed" without eating the layout.

interface SectionErrorFallbackProps {
  sectionName: string | undefined;
  error: Error | null;
  onRetry: () => void;
  className?: string;
}

function SectionErrorFallback({
  sectionName,
  error,
  onRetry,
  className,
}: SectionErrorFallbackProps) {
  const label = sectionName ? `"${sectionName}"` : "This section";

  return (
    <div
      role="alert"
      aria-live="polite"
      className={cn(
        "flex flex-col items-center justify-center gap-3",
        "rounded-xl border border-danger/20 bg-danger/5 px-6 py-10 text-center",
        className,
      )}
    >
      <div className="flex size-10 items-center justify-center rounded-full bg-danger/10 text-danger">
        <AlertTriangle className="size-5" aria-hidden="true" />
      </div>

      <div className="flex flex-col gap-1">
        <p className="text-sm font-semibold text-foreground">
          {label} failed to load
        </p>
        {error?.message && (
          <p className="text-xs text-muted-foreground">{error.message}</p>
        )}
      </div>

      <button
        type="button"
        onClick={onRetry}
        className={cn(
          "mt-1 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2",
          "bg-danger/10 text-xs font-semibold text-danger",
          "transition-colors hover:bg-danger/20",
        )}
      >
        <RefreshCw className="size-3.5" aria-hidden="true" />
        Retry
      </button>
    </div>
  );
}
