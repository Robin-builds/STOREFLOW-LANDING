import { landing } from "@/content/landing";
import { Section } from "@/components/ui/Section";

/** Prueba que el visitante hace en su negocio, con lápiz y papel: solo texto (spec 008, FR-003). */
export function TryIt() {
  const { tryIt } = landing;

  return (
    <Section section="try" titleId="prueba-title" title={tryIt.title} tone="surface">
      <ol className="mx-auto max-w-md list-decimal space-y-1 pl-5 text-[15px] text-fg sm:space-y-2 sm:text-lg">
        {tryIt.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <p className="mt-3 text-center font-bold text-fg sm:mt-5 sm:text-xl">{tryIt.punch}</p>
    </Section>
  );
}
