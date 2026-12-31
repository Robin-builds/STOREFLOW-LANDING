import { landing } from "@/content/landing";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

/** El mes de prueba: qué incluye, cuánto dura y qué queda después (spec 008, FR-010). */
export function MonthPlan() {
  const { month } = landing;

  return (
    <Section section="month" titleId="mes-title" title={month.title} tone="surface">
      <div className="mx-auto max-w-xl rounded-card border border-line bg-surface-2 p-3.5 sm:p-8">
        <ul className="list-disc space-y-1 pl-5 text-[15px] leading-snug text-fg sm:space-y-2 sm:text-lg">
          {month.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-3 text-[15px] leading-snug text-muted-2 sm:mt-5 sm:text-base">{month.note}</p>
        <div className="mt-3.5 flex justify-center sm:mt-6">
          <Button href={month.cta.href} cta="install">
            {month.cta.label}
          </Button>
        </div>
      </div>
    </Section>
  );
}
