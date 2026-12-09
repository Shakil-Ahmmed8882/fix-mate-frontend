import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { baseButtonVariants } from "@/design-system/button/button.variants";
import type { BookingStatus } from "@/modules/booking/shared/types/booking.types";
import { getBookingStatusConfig } from "@/modules/booking/shared/util/getBookingStatusConfig";
import { cn } from "@/lib/utils";
import { HOW_IT_WORKS_STEPS } from "../components/how-it-works-steps";

const HERO_COLUMNS: { status: BookingStatus; stepIndexes: number[] }[] = [
  { status: "REQUESTED", stepIndexes: [0] },
  { status: "ACCEPTED", stepIndexes: [1] },
  { status: "PAID", stepIndexes: [2] },
  { status: "COMPLETED", stepIndexes: [3, 4] },
];

function getStatusIndicatorClass(status: BookingStatus) {
  if (status === "REQUESTED") return "bg-warning";
  if (status === "COMPLETED") return "bg-muted-foreground";
  return "bg-info";
}

export function HeroSection() {
  return (
    <section
      className="relative isolate -mt-24 min-h-[900px] overflow-hidden pb-0"
      aria-labelledby="home-hero-title"
    >
      <div className="hero-mesh pointer-events-none absolute inset-x-0 top-0 h-[640px]" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex flex-col items-center px-5 pt-[128px] text-center sm:px-8">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
          Home services, on the record
        </p>
        <h1
          id="home-hero-title"
          className="mt-4 max-w-[860px] font-display text-[40px] leading-none font-extrabold tracking-[-0.045em] text-foreground sm:text-[62px]"
        >
          If your home needs work, bring it to FixMate.
        </h1>
        <p className="mt-[18px] max-w-[600px] text-base leading-[1.6] text-muted-foreground sm:text-[18px]">
          Book a vetted plumber, electrician, cleaner, or painter â€” and track the whole job, from
          request to review, without a single phone call.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/services"
            className={cn(
              baseButtonVariants({ size: "md", intent: "primary" }),
              "h-11 rounded-lg px-5 text-[15px] font-semibold",
            )}
          >
            Browse services
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="#how-it-works"
            className={cn(
              baseButtonVariants({ size: "md", intent: "outline" }),
              "h-11 rounded-lg px-5 text-[15px] font-semibold",
            )}
          >
            How it works
          </Link>
        </div>
      </div>

      <div className="absolute inset-x-0 top-[470px] z-10 h-[430px] overflow-hidden [perspective:2200px]">
        <div className="fan-scene h-[430px] w-[1440px]">
          {HERO_COLUMNS.map((column, index) => {
            const status = getBookingStatusConfig(column.status);
            const steps = column.stepIndexes.flatMap((stepIndex) => {
              const step = HOW_IT_WORKS_STEPS[stepIndex];
              return step ? [step] : [];
            });

            return (
              <article
                key={column.status}
                className="fan-column absolute min-h-[380px] w-[250px] rounded-[10px] border border-border bg-card p-[10px] shadow-fan motion-safe:transition-[translate] motion-safe:duration-300 motion-safe:hover:translate-y-[-4px] motion-reduce:transition-none"
                style={{
                  left: `${210 + index * 270}px`,
                  top: `${20 + Math.abs(index - 1.5) * 18}px`,
                  transform: `rotateY(${(index - 1.5) * -9}deg) rotateZ(${(index - 1.5) * 2.5}deg)`,
                }}
              >
                <div className="mb-[10px] flex items-center gap-[7px] text-xs font-bold text-card-foreground">
                  <span
                    className={cn("size-[7px] rounded-full", getStatusIndicatorClass(column.status))}
                    aria-hidden="true"
                  />
                  {status.label}
                </div>
                <div className="flex flex-col gap-[9px]">
                  {steps.map((step) => (
                    <div key={step.step} className="rounded-[9px] border border-border bg-card p-[11px]">
                      <p className="text-[13px] font-semibold text-card-foreground">{step.title}</p>
                      <p className="mt-1 text-[11px] leading-[1.45] text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[150px] bg-gradient-to-b from-transparent to-background"
        aria-hidden="true"
      />
    </section>
  );
}
