import { landing } from "@/content/landing";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";

/**
 * Funciones del panel web (spec 007). La etiqueta "En planes pagados" va primero y cubre a todo
 * el bloque (Principio I). Sin botón: la única conversión es instalar la app (Principio II).
 */
export function WebPanel() {
  const { webPanel } = landing;

  return (
    <section data-section="web" aria-labelledby="panel-web-title" className="bg-canvas py-section">
      <Container>
        <div className="card-hover grid gap-5 rounded-[2rem] border border-line bg-surface-2 p-5 sm:p-8 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-12">
          <div>
            <p className="text-sm font-bold text-accent-text">{webPanel.label}</p>
            <h2 id="panel-web-title" className="mt-1 text-3xl font-bold tracking-tight text-fg sm:text-4xl">
              {webPanel.title}
            </h2>
          </div>
          <ul className="space-y-3">
            {webPanel.items.map((item) => (
              <li key={item.title} className="flex gap-4">
                <span className="card-icon grid size-10 shrink-0 place-items-center rounded-xl bg-primary/12 text-primary">
                  <Icon name={item.icon} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-fg">{item.title}</h3>
                  <p className="mt-0.5 text-fg-2">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
