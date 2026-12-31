import { landing } from "@/content/landing";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";

/**
 * Tres pares: cada dolor con su resultado (spec 006, FR-004). El dolor va arriba, en tono
 * neutro; el resultado, abajo y en color primario, para que pese más.
 * data-pillar, data-pain y data-result los lee las pruebas de tests/browser.
 */
export function Problems() {
  const { problems } = landing;

  return (
    <Section section="problems" titleId="problemas-title" title={problems.title} intro={problems.intro} tone="canvas">
      <ul className="grid gap-2 sm:gap-4 lg:grid-cols-3 lg:gap-6">
        {problems.items.map(({ pain, result }, i) => (
          <li
            key={pain.title}
            data-pillar={i + 1}
            className="card-hover flex flex-col rounded-card border border-line bg-surface p-3 shadow-card sm:p-5"
          >
            {/* flex-1 alinea los resultados de las 3 tarjetas aunque un dolor ocupe más líneas */}
            <div data-pain="" className="flex flex-1 gap-3">
              <span className="mt-0.5 hidden shrink-0 text-accent sm:block">
                <Icon name={pain.icon} className="size-5" />
              </span>
              <div>
                {/* En celular el título y el texto van seguidos, para ahorrar líneas */}
                <h3 className="inline text-[15px] font-semibold text-fg sm:block sm:text-base">{pain.title}</h3>{" "}
                <p className="inline text-[15px] leading-snug text-fg-2 sm:mt-0.5 sm:block sm:text-base">{pain.description}</p>
              </div>
            </div>
            <div data-result="" className="mt-2 flex gap-3 border-t border-line pt-2 sm:mt-4 sm:pt-4">
              <span className="card-icon hidden size-10 shrink-0 place-items-center rounded-xl bg-primary/12 text-primary sm:grid">
                <Icon name={result.icon} className="size-5" />
              </span>
              <div>
                <h3 className="inline text-[15px] font-bold text-primary sm:block sm:text-lg">{result.title}</h3>{" "}
                <p className="inline text-[15px] leading-snug text-fg sm:mt-0.5 sm:block sm:text-base">{result.description}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
