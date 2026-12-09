import Link from "next/link";
import { ShowIf } from "@/design-system/guard/ShowIf";
import { BaseAvatar } from "@/design-system/image/variation/avatar/BaseAvatar";
import { baseButtonVariants } from "@/design-system/button/button.variants";
import { cn } from "@/lib/utils";
import type { Service } from "@/modules/service/shared/types/service.types";

interface ServiceCardProps {
  service: Service;
  number: number;
}

export function ServiceCard({ service, number }: ServiceCardProps) {
  const technicianProfile = service.technician.technicianProfile;
  const skills = technicianProfile?.skills ?? [];

  return (
    <li className="relative rounded-[10px] border border-border bg-card transition-colors hover:border-primary/40">
      <div className="flex justify-between border-b border-border px-5 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
        <span>No. {String(number).padStart(3, "0")}</span>
        <span>{service.category.name}</span>
      </div>

      <div className="h-[90px] px-5 pt-[18px]">
        <h2 className="line-clamp-1 font-display text-[18px] font-semibold leading-6 tracking-tight text-card-foreground">
          {service.title}
        </h2>
        <p className="mt-1 line-clamp-1 text-[13px] leading-5 text-muted-foreground">
          {service.description}
        </p>

        <ShowIf condition={skills.length > 0}>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {skills.slice(0, 3).map((skill) => (
              <li
                key={skill}
                className="rounded-pill bg-muted px-[9px] py-[3px] text-[11px] leading-[14px] text-muted-foreground"
              >
                {skill}
              </li>
            ))}
          </ul>
        </ShowIf>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-dashed border-chart-axis px-5 py-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <BaseAvatar
            name={service.technician.name}
            size="xs"
            className="size-[30px] text-xs"
          />
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-semibold text-card-foreground">
              {service.technician.name}
            </span>
            <span className="font-display text-[13px] font-semibold leading-4 text-primary">
              ${service.price}
            </span>
          </div>
        </div>

        <span className="absolute top-[122px] -left-[10px] size-[18px] rounded-full border border-border bg-background" aria-hidden="true" />
        <span className="absolute top-[122px] -right-[10px] size-[18px] rounded-full border border-border bg-background" aria-hidden="true" />

        <Link
          href={`/technicians/${service.technician.id}`}
          className={cn(
            baseButtonVariants({ size: "sm", intent: "primary" }),
            "h-[34px] shrink-0 rounded-lg px-[14px] text-[13px] font-semibold transition-colors",
          )}
        >
          Book
        </Link>
      </div>
    </li>
  );
}
