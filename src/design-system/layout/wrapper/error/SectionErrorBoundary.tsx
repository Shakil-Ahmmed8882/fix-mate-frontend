"use client";

import { Component, type ReactNode, type ErrorInfo } from "react";
import { LoadingErrorState } from "@/design-system/placeholder/loading-error/LoadingErrorState";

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
}

export class SectionErrorBoundary extends Component<
  SectionErrorBoundaryProps,
  SectionErrorBoundaryState
> {
  constructor(props: SectionErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): SectionErrorBoundaryState {
    return { hasError: true };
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
    this.setState({ hasError: false });
  };

  render(): ReactNode {
    if (!this.state.hasError) return this.props.children;
    if (this.props.fallback !== undefined) return this.props.fallback;

    return (
      <SectionErrorFallback
        onRetry={this.handleRetry}
        className={this.props.className}
      />
    );
  }
}

// ── Default inline fallback ───────────────────────────────────────────────────
// Compact by design: signals "this section failed" without eating the layout.

interface SectionErrorFallbackProps {
  onRetry: () => void;
  className?: string;
}

function SectionErrorFallback({
  onRetry,
  className,
}: SectionErrorFallbackProps) {
  return <LoadingErrorState onRetry={onRetry} className={className} />;
}
