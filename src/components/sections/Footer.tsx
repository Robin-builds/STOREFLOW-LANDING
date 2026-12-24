import { URLS, landing } from "@/content/landing";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

// Año calculado al construir la página (es estática). Fuera del render para mantener
// el componente puro; se actualiza en cada deploy.
const BUILD_YEAR = new Date().getFullYear();

// muted-2: el footer usa el fondo más profundo (bg-bottom) y text-3 no alcanza AA ahí en claro
const linkClass = "rounded-sm text-muted-2 transition-colors hover:text-fg";

export function Footer() {
  const { footer, a11y } = landing;

  // Enlaces externos del pie; todos salen de URLS (Principio II)
  const links = [
    { label: footer.loginLabel, href: URLS.dashboard },
    { label: footer.contactLabel, href: URLS.whatsappGeneral },
    { label: footer.privacyLabel, href: URLS.privacyPolicy },
  ];

  return (
    <footer data-section="footer" className="bg-deep">
      <Container className="flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Logo size="footer" />
          <p className="mt-2 max-w-xs text-sm text-muted-2">{footer.tagline}</p>
        </div>

        <nav aria-label={footer.navLabel}>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {link.label}
                  <span className="sr-only"> {a11y.newTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-wrap justify-between gap-x-6 py-4 text-sm text-muted-2">
          <p>{footer.byline}</p>
          <p>© {BUILD_YEAR}</p>
        </Container>
      </div>
    </footer>
  );
}
