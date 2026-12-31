"use client";

import { useEffect, useRef, useState, type ComponentPropsWithoutRef } from "react";

type Props = ComponentPropsWithoutRef<"div"> & { as?: "div" | "li" | "ol" };

/**
 * Marca data-seen cuando el elemento entra en pantalla, para que en celular (sin mouse) las
 * animaciones de globals.css partan solas. Sin JavaScript se ve igual, quieto.
 */
export function InView({ as = "div", children, ...props }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  const Tag = as as React.ElementType;
  return (
    <Tag ref={ref} data-seen={seen || undefined} {...props}>
      {children}
    </Tag>
  );
}
