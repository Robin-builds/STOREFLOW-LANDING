import { landing } from "@/content/landing";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

/**
 * Oferta Fundador (spec 008, FR-012 a FR-015). Botón secundario: la conversión principal es
 * instalar (Principio II). Con founder.active en false no se dibuja nada.
 */
export function Founder() {
  const { founder } = landing;

  if (!founder.active) return null;

  return (
    <Section section="founder" titleId="fundador-title" title={founder.title} tone="surface">
      <div className="mx-auto max-w-xl rounded-card border border-line bg-surface-2 p-3.5 sm:p-8">
        <ul className="list-disc space-y-1 pl-5 text-[15px] leading-snug text-fg sm:space-y-2 sm:text-lg">
          {founder.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-3 text-[15px] leading-snug text-muted-2 sm:mt-5 sm:text-base">{founder.condition}</p>
        <div className="mt-3.5 flex justify-center sm:mt-6">
          <Button href={founder.cta.href} variant="secondary" cta="founder">
            {founder.cta.label}
          </Button>
        </div>
      </div>
    </Section>
  );
}
