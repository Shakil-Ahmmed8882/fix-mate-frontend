import { VALUE_PROPS } from "../components/value-props";

export function ValuePropsSection() {
  return (
    <section className="mx-auto max-w-360 px-4 py-14 sm:px-6 lg:px-8">
      <ul className="grid gap-10 sm:grid-cols-3">
        {VALUE_PROPS.map(({ title, description, icon: Icon }) => (
          <li key={title} className="flex flex-col items-start gap-4">
            <span className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-lg font-semibold text-foreground">{title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
