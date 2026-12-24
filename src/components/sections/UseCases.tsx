import { landing } from "@/content/landing";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";

/** Casos de uso por rubro: superficie neutra e íconos cian. */
export function UseCases() {
  const { useCases } = landing;

  return (
    <Section section="usecases" titleId="rubros-title" title={useCases.title} tone="surface">
      <ul className="grid gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {useCases.items.map((item) => (
          <li key={item.title} data-pillar={item.pillar} className="card-hover flex gap-4 rounded-card border border-line bg-surface-2 p-4 lg:p-5">
            <span className="card-icon grid size-10 shrink-0 place-items-center rounded-xl bg-primary/12 text-primary">
              <Icon name={item.icon} />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-fg">{item.title}</h3>
              {/* Primero la situación del rubro, después qué se hace. muted-2 cumple AA sobre surface-2 */}
              <p data-situation="" className="mt-0.5 text-sm text-muted-2">
                {item.situation}
              </p>
              <p className="mt-1 text-fg">{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
