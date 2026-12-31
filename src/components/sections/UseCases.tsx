import { landing } from "@/content/landing";
import { Section } from "@/components/ui/Section";

/** Casos de uso por rubro, en filas simples: son 10 y con tarjetas la página no cabe en 7 pantallas. */
export function UseCases() {
  const { useCases } = landing;

  return (
    <Section section="usecases" titleId="rubros-title" title={useCases.title} tone="canvas">
      <ul className="grid sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
        {useCases.items.map((item) => (
          <li key={item.title} data-pillar={item.pillar} className="border-b border-line py-1.5 sm:py-3">
            <h3 className="text-[15px] font-semibold text-fg sm:text-lg">{item.title}</h3>
            {/* Primero la situación del rubro, después qué se hace */}
            <p data-situation="" className="text-sm leading-snug text-muted-2">
              {item.situation}
            </p>
            <p className="text-sm leading-snug text-fg sm:mt-1 sm:text-base">{item.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
