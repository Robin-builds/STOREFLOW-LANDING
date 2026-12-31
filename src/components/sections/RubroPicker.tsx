"use client";

import { useState } from "react";
import type { IconName } from "@/content/landing";
import { Icon } from "@/components/ui/Icon";

type Rubro = { icon: IconName; title: string; situation: string; description: string; pillar: 1 | 2 | 3 };

/**
 * Grilla de 3×3: al tocar un rubro se muestra su texto (spec 009, FR-016). Los 9 textos están en
 * la página; solo se ve el elegido. Parte con el primero para que no quede un hueco.
 */
export function RubroPicker({ items }: { items: Rubro[] }) {
  const [selected, setSelected] = useState(0);

  return (
    <div data-tabs="" className="mx-auto max-w-3xl">
      <ul className="grid grid-cols-3 gap-2 sm:gap-3">
        {items.map((item, i) => (
          <li key={item.title} className="grid">
            <button
              type="button"
              aria-pressed={i === selected}
              aria-controls="rubro-detalle"
              onClick={() => setSelected(i)}
              className="rubro flex min-h-20 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-card border border-line bg-surface px-1 py-2.5 text-center text-sm leading-tight font-semibold text-fg-2 transition-colors hover:border-primary aria-pressed:border-primary aria-pressed:bg-primary/12 aria-pressed:text-fg sm:min-h-24 sm:text-base"
            >
              <Icon name={item.icon} className="rubro-icon size-6 text-primary sm:size-8" />
              {item.title}
            </button>
          </li>
        ))}
      </ul>
      {/* Alto mínimo fijo: la página no salta al cambiar de rubro */}
      <div id="rubro-detalle" aria-live="polite" className="mx-auto mt-3 min-h-52 max-w-xl text-center sm:mt-5 sm:min-h-44">
        {items.map((item, i) => (
          <div key={item.title} data-rubro="" data-pillar={item.pillar} hidden={i !== selected} className="rubro-detail">
            <h3 className="sr-only">{item.title}</h3>
            {/* Primero la situación del rubro, después qué se hace */}
            <p data-situation="" className="text-base leading-snug font-bold text-primary sm:text-xl">
              {item.situation}
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-fg sm:text-lg">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
