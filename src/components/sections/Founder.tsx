import { landing } from "@/content/landing";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

/**
 * Oferta Fundador, el bloque más destacado del medio de la página: tinta de marca y borde naranja
 * en ambos temas (spec 009, FR-009). El botón sigue siendo secundario: la conversión principal es
 * instalar (Principio II). Con founder.active en false no se dibuja nada.
 */
export function Founder() {
  const { founder } = landing;

  if (!founder.active) return null;

  return (
    <section data-section="founder" aria-labelledby="fundador-title" className="bg-canvas py-[22px] sm:py-section">
      <Container>
        <div
          data-theme="dark"
          className="relative isolate mx-auto max-w-3xl overflow-hidden rounded-[2rem] border-2 border-brand-orange bg-brand-ink px-4 py-6 text-center shadow-card sm:px-12 sm:py-10"
        >
          {/* Brillos de marca decorativos, como en el cierre */}
          <div aria-hidden="true" className="absolute -top-24 -left-20 -z-10 size-72 rounded-full bg-brand-orange/20 blur-3xl" />
          <div aria-hidden="true" className="absolute -right-24 -bottom-28 -z-10 size-72 rounded-full bg-brand-cyan/20 blur-3xl" />

          <h2 id="fundador-title" className="text-2xl font-extrabold tracking-tight text-fg sm:text-4xl">
            {founder.title}
          </h2>
          <ul className="mx-auto mt-3.5 w-fit list-disc space-y-1 pl-5 text-left text-[15px] leading-snug text-fg marker:text-brand-orange sm:mt-6 sm:space-y-2 sm:text-lg">
            {founder.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-3 text-[15px] leading-snug text-fg-2 sm:mt-5 sm:text-base">{founder.condition}</p>
          <div className="mt-3.5 flex justify-center sm:mt-6 [&_a]:border-2 [&_a]:border-brand-orange">
            <Button href={founder.cta.href} variant="secondary" cta="founder">
              {founder.cta.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
