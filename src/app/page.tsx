import { landing } from "@/content/landing";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { TryIt } from "@/components/sections/TryIt";
import { Problems } from "@/components/sections/Problems";
import { Attributes } from "@/components/sections/Attributes";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { UseCases } from "@/components/sections/UseCases";
import { MonthPlan } from "@/components/sections/MonthPlan";
import { Founder } from "@/components/sections/Founder";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";

/** Landing completa en el orden obligatorio de la spec 008. Todo es Server Component. */
export default function Home() {
  return (
    <>
      {/* Enlace de salto: primer elemento enfocable, visible solo al recibir foco */}
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-button focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary"
      >
        {landing.a11y.skip}
      </a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <TryIt />
        <Problems />
        <Attributes />
        <HowItWorks />
        <MonthPlan />
        <UseCases />
        <Founder />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
