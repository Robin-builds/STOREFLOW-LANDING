import { landing } from "@/content/landing";
import { InView } from "@/components/ui/InView";
import { Section } from "@/components/ui/Section";

/**
 * Tres pares: cada dolor con su resultado (spec 006, FR-004). El problema va en color de alerta
 * y la solución se enciende debajo (spec 009, FR-013).
 * data-pillar, data-pain y data-result los lee las pruebas de tests/browser.
 */
export function Problems() {
  const { problems } = landing;

  return (
    <Section section="problems" titleId="problemas-title" title={problems.title} intro={problems.intro} tone="canvas">
      <ul className="grid gap-2.5 sm:gap-4 lg:grid-cols-3 lg:gap-6">
        {problems.items.map(({ pain, result }, i) => (
          <InView
            as="li"
            key={pain.title}
            data-pillar={i + 1}
            className="pain-card card-hover flex flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card"
          >
            {/* flex-1 alinea los resultados de las 3 tarjetas aunque un dolor ocupe más líneas */}
            <div data-pain="" className="flex-1 bg-danger/8 p-2.5 sm:p-5">
              <div>
                {/* En celular el título y el texto van seguidos, para ahorrar líneas */}
                <h3 className="inline text-[15px] font-semibold text-fg sm:block sm:text-base">{pain.title}</h3>{" "}
                <p className="inline text-[15px] leading-snug text-fg-2 sm:mt-0.5 sm:block sm:text-base">{pain.description}</p>
              </div>
            </div>
            <div data-result="" className="result-row border-t-2 border-primary bg-primary/10 p-2.5 sm:p-5">
              <div>
                <h3 className="inline text-[15px] font-bold text-primary sm:block sm:text-lg">{result.title}</h3>{" "}
                <p className="inline text-[15px] leading-snug text-fg sm:mt-0.5 sm:block sm:text-base">{result.description}</p>
              </div>
            </div>
          </InView>
        ))}
      </ul>
    </Section>
  );
}
