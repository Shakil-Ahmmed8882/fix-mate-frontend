import { Heading } from "@/design-system/typography/Heading";
import { ShowIf } from "@/design-system/guard/ShowIf";
import type { TechnicianDetail } from "@/modules/technician/shared/types/technician.types";

interface AboutSectionProps {
  technician: TechnicianDetail;
}

export function AboutSection({ technician }: AboutSectionProps) {
  const bio = technician.profile?.bio;
  const skills = technician.technicianProfile?.skills ?? [];
  const firstName = technician.name.split(" ")[0];

  return (
    <section className="flex flex-col gap-4 rounded-card border border-border bg-card p-6 shadow-card">
      <Heading as="h2" className="font-display text-lg font-semibold tracking-tight">
        About
      </Heading>

      {bio ? (
        <p className="text-sm leading-relaxed text-muted-foreground">{bio}</p>
      ) : (
        <p className="text-sm italic leading-relaxed text-muted-foreground">
          {`${firstName} hasn't added a bio yet.`}
        </p>
      )}

      <ShowIf condition={skills.length > 0}>
        <ul className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-pill bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
            >
              {skill}
            </li>
          ))}
        </ul>
      </ShowIf>
    </section>
  );
}
