import { landing } from "@/content/landing";
import { Section } from "@/components/ui/Section";

/** Cuatro atributos de trabajo en bodega, en 2 columnas también en celular para no alargar la página. */
export function Attributes() {
  const { attributes } = landing;

  return (
    <Section section="attributes" titleId="atributos-title" title={attributes.title} tone="surface">
      <ul className="grid grid-cols-2 gap-1.5 sm:gap-4 lg:grid-cols-4">
        {attributes.items.map((item) => (
          <li key={item.title} className="card-hover rounded-card border border-line bg-surface-2 p-2.5 sm:p-5">
            <h3 className="text-sm font-semibold text-fg sm:text-lg">{item.title}</h3>
            <p className="mt-0.5 text-sm leading-snug text-fg-2 sm:mt-1 sm:text-base">{item.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
