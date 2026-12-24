import { landing } from "@/content/landing";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";

/**
 * Franja de credibilidad bajo el hero, sobre superficie elevada (surface-2) con íconos en el
 * primario. Hechos verificables del producto, nunca métricas de tracción (Principio I).
 */
export function Credibility() {
  const { credibility } = landing;

  return (
    <section data-section="credibility" aria-labelledby="credibilidad-title" className="bg-surface-2">
      <Container className="py-5 sm:py-6">
        <h2 id="credibilidad-title" className="sr-only">
          {credibility.title}
        </h2>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-7 lg:grid-cols-4 lg:gap-8">
          {credibility.items.map((item) => (
            <li key={item.title} className="card-hover card-ghost flex items-center gap-3">
              <span className="card-icon grid size-10 shrink-0 place-items-center rounded-xl bg-surface text-primary shadow-card">
                <Icon name={item.icon} className="size-5" />
              </span>
              <p className="text-sm font-semibold text-fg sm:text-base">{item.title}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
