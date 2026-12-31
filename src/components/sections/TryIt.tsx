import { landing } from "@/content/landing";
import { Icon } from "@/components/ui/Icon";
import { InView } from "@/components/ui/InView";
import { Section } from "@/components/ui/Section";

/** Prueba que el visitante hace en su negocio: sin campos ni botones (spec 008, FR-003). */
export function TryIt() {
  const { tryIt } = landing;

  return (
    <Section section="try" titleId="prueba-title" title={tryIt.title} tone="surface">
      <InView as="ol" className="mx-auto grid max-w-3xl gap-2 sm:grid-cols-3 sm:gap-4">
        {tryIt.steps.map((step, i) => (
          <li
            key={step.text}
            className="try-card card-hover flex items-center gap-3 rounded-card border border-line bg-surface-2 p-2.5 sm:flex-col sm:p-5 sm:text-center"
          >
            {/* El dibujo es decorativo: el paso se entiende con el texto */}
            <span
              aria-hidden="true"
              className={`try-art card-icon grid size-11 shrink-0 place-items-center rounded-xl text-lg font-extrabold sm:size-16 sm:text-2xl ${
                i === tryIt.steps.length - 1 ? "bg-danger/15 text-danger" : "bg-primary/12 text-primary"
              }`}
            >
              {step.figure ?? <Icon name="box" className="size-6 sm:size-8" />}
            </span>
            <p className="text-[15px] leading-snug text-fg sm:text-lg">{step.text}</p>
          </li>
        ))}
      </InView>
      <p className="mt-3 text-center font-bold text-fg sm:mt-5 sm:text-xl">{tryIt.punch}</p>
    </Section>
  );
}
