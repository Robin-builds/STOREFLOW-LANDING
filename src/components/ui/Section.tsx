import { Container } from "./Container";

type SectionProps = {
  /** Nombre estable de la sección para las pruebas de tests/browser (data-section) */
  section: string;
  /** id del H2; también sirve para aria-labelledby */
  titleId: string;
  title: string;
  intro?: string;
  /** Ancla de navegación (ej. "como-funciona") */
  id?: string;
  /** Fondo de la sección; las consecutivas alternan canvas/surface para marcar ritmo (FR-013) */
  tone?: "canvas" | "surface" | "surface-2";
  children: React.ReactNode;
};

const tones = {
  canvas: "bg-canvas",
  surface: "bg-surface",
  "surface-2": "bg-surface-2",
} as const;

/**
 * Bloque de sección estándar: padding vertical del token --spacing-section y encabezado
 * H2 + bajada. Sin bordes: el cambio de fondo separa las secciones.
 */
export function Section({ section, titleId, title, intro, id, tone = "canvas", children }: SectionProps) {
  return (
    // scroll-mt compensa la barra sticky al llegar por ancla
    <section data-section={section} id={id} aria-labelledby={titleId} className={`${tones[tone]} scroll-mt-16 py-[22px] sm:py-section`}>
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 id={titleId} className="text-2xl font-bold tracking-tight text-fg sm:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-1 text-base text-fg-2 sm:mt-2 sm:text-lg">{intro}</p>}
        </div>
        <div className="mt-3.5 sm:mt-6 md:mt-8">{children}</div>
      </Container>
    </section>
  );
}
