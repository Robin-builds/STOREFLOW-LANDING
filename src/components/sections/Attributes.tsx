import { landing } from "@/content/landing";
import { InView } from "@/components/ui/InView";
import { Section } from "@/components/ui/Section";
import { AttributeArt } from "./AttributeArt";

/** Cuatro atributos de trabajo en bodega, en 2 columnas también en celular para no alargar la página. */
export function Attributes() {
  const { attributes } = landing;

  return (
    <Section section="attributes" titleId="atributos-title" title={attributes.title} tone="surface">
      <ul className="grid grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-4">
        {attributes.items.map((item) => (
          <InView as="li" key={item.title} className="art-card card-hover overflow-hidden rounded-card border border-line bg-surface-2 shadow-card">
            <AttributeArt name={item.art} />
            <h3 className="px-2.5 pt-2 text-sm leading-tight font-bold text-fg sm:px-5 sm:pt-4 sm:text-lg">{item.title}</h3>
            <p className="px-2.5 pt-1 pb-2.5 text-sm leading-snug text-fg-2 sm:px-5 sm:pb-5 sm:text-base">{item.description}</p>
          </InView>
        ))}
      </ul>
    </Section>
  );
}
