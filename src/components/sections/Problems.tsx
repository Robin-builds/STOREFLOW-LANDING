import { landing } from "@/content/landing";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";

/**
 * Tres pares: cada dolor con su resultado (spec 006, FR-004). El dolor va arriba, en tono
 * neutro; el resultado, abajo y en color primario, para que pese más.
 * data-pillar, data-pain y data-result los lee scripts/verify-landing.mjs.
 */
export function Problems() {
  const { problems } = landing;

  return (
    <Section section="problems" titleId="problemas-title" title={problems.title} intro={problems.intro} tone="canvas">
      <ul className="grid gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-6">
        {problems.items.map(({ pain, result }, i) => (
          <li
            key={pain.title}
            data-pillar={i + 1}
            className="card-hover flex flex-col rounded-card border border-line bg-surface p-5 shadow-card"
          >
            {/* flex-1 alinea los resultados de las 3 tarjetas aunque un dolor ocupe más líneas */}
            <div data-pain="" className="flex flex-1 gap-3">
              <span className="mt-0.5 shrink-0 text-accent">
                <Icon name={pain.icon} className="size-5" />
              </span>
              <div>
                <h3 className="font-semibold text-fg">{pain.title}</h3>
                <p className="mt-0.5 text-fg-2">{pain.description}</p>
              </div>
            </div>
            <div data-result="" className="mt-4 flex gap-3 border-t border-line pt-4">
              <span className="card-icon grid size-10 shrink-0 place-items-center rounded-xl bg-primary/12 text-primary">
                <Icon name={result.icon} className="size-5" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-primary">{result.title}</h3>
                <p className="mt-0.5 text-fg">{result.description}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
