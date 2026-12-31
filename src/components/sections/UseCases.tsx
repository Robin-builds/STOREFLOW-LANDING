import { landing } from "@/content/landing";
import { Section } from "@/components/ui/Section";
import { RubroPicker } from "./RubroPicker";

/** Casos de uso por rubro: cada visitante busca el suyo (spec 009, FR-016). */
export function UseCases() {
  const { useCases } = landing;

  return (
    <Section section="usecases" titleId="rubros-title" title={useCases.title} tone="canvas">
      <RubroPicker items={useCases.items} />
    </Section>
  );
}
