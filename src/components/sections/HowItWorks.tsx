import { landing } from "@/content/landing";
import { Section } from "@/components/ui/Section";

/** 3 pasos numerados: en celular, número a la izquierda; desde 768 px, en columnas. Destino del CTA secundario "Ver cómo funciona". */
export function HowItWorks() {
  const { howItWorks, a11y } = landing;

  return (
    <Section
      section="how"
      id={howItWorks.id}
      titleId="como-funciona-title"
      title={howItWorks.title}
      tone="canvas"
    >
      <ol className="relative grid gap-7 md:grid-cols-3 md:gap-8">
        {/* Línea que une los pasos en escritorio; pasa por el centro de los números (56px) */}
        <span
          aria-hidden="true"
          className="absolute top-7 right-[16.66%] left-[16.66%] hidden h-px bg-line md:block"
        />

        {howItWorks.steps.map((step, i) => (
          <li key={step.title} className="card-hover card-ghost relative flex items-center gap-4 md:flex-col md:gap-0 md:text-center">
            {/* Número de paso con más peso visual: 56px, primario del tema */}
            <span className="relative grid size-12 shrink-0 place-items-center md:size-14 rounded-full bg-primary text-2xl font-extrabold text-on-primary shadow-card">
              <span className="sr-only">{a11y.step} </span>
              {i + 1}
            </span>
            <div className="md:mt-4">
              <h3 className="text-lg font-semibold text-fg md:text-xl">{step.title}</h3>
              <p className="mt-0.5 max-w-xs text-fg-2 md:mt-1">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
