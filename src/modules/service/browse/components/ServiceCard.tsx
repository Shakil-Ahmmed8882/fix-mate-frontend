import Link from "next/link";
import { ShowIf } from "@/design-system/guard/ShowIf";
import { BaseAvatar } from "@/design-system/image/variation/avatar/BaseAvatar";
import { baseButtonVariants } from "@/design-system/button/button.variants";
import { cn } from "@/lib/utils";
import type { Service } from "@/modules/service/shared/types/service.types";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const technicianProfile = service.technician.technicianProfile;
  const skills = technicianProfile?.skills ?? [];

  return (
    <li className="flex flex-col gap-4 rounded-card border border-border bg-card p-5 shadow-card transition-all hover:-translate-y-1 hover:border-primary/40">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="rounded-pill bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
            {service.category.name}
          </span>
          <p className="mt-2 font-display text-lg font-semibold tracking-tight text-card-foreground">
            {service.title}
          </p>
        </div>

        <ShowIf condition={technicianProfile?.isAvailable === true}>
          <span className="shrink-0 rounded-pill bg-success/10 px-2.5 py-1 text-[10px] font-mono font-semibold uppercase tracking-widest text-success">
            Available
          </span>
        </ShowIf>
      </div>

      <p className="line-clamp-2 text-sm text-muted-foreground">{service.description}</p>

      <ShowIf condition={skills.length > 0}>
        <ul className="flex flex-wrap gap-1.5">
          {skills.slice(0, 3).map((skill) => (
            <li
              key={skill}
              className="rounded-pill bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
            >
              {skill}
            </li>
          ))}
        </ul>
      </ShowIf>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
        <div className="flex items-center gap-3">
          <BaseAvatar name={service.technician.name} size="md" />
          <div className="flex flex-col">
            <span className="text-sm font-medium text-card-foreground">
              {service.technician.name}
            </span>
            <span className="font-display text-sm font-bold text-primary">${service.price}</span>
          </div>
        </div>

        <Link
          href={`/technicians/${service.technician.id}`}
          className={cn(baseButtonVariants({ size: "sm", intent: "primary" }))}
        >
          View profile
        </Link>
      </div>
    </li>
  );
}
