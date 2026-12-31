import type { ArtName } from "@/content/landing";
import { Icon } from "@/components/ui/Icon";

/** Escenas decorativas de "Hecha para trabajar en bodega" (spec 009, FR-014): solo CSS y SVG. */
export function AttributeArt({ name }: { name: ArtName }) {
  return (
    <div
      aria-hidden="true"
      data-theme="dark"
      data-art={name}
      className="art relative grid h-16 place-items-center overflow-hidden bg-brand-ink sm:h-28"
    >
      {name === "offline" && (
        <div className="relative">
          <Icon name="offline" className="art-signal size-9 text-brand-cyan sm:size-14" />
          {/* Lo anotado queda guardado aunque no haya señal */}
          <span className="art-check absolute -right-4 -bottom-1 grid size-5 place-items-center rounded-full bg-brand-cyan text-brand-ink sm:size-7">
            <Icon name="check" className="size-3 sm:size-4" />
          </span>
        </div>
      )}
      {name === "dark" && (
        <>
          <div className="flex gap-2 text-fg/25 sm:gap-3">
            {[0, 1, 2].map((i) => (
              <Icon key={i} name="box" className="size-8 sm:size-12" />
            ))}
          </div>
          <span className="art-light absolute top-1/2 left-1/2 size-20 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(255_236_170/0.75),transparent_65%)] mix-blend-screen sm:size-36" />
        </>
      )}
      {name === "team" && (
        <div className="flex -space-x-2">
          {["bg-brand-cyan", "bg-brand-cyan/80", "bg-brand-cyan/60"].map((color) => (
            <span key={color} className={`art-mate grid size-9 place-items-center rounded-full border-2 border-brand-ink text-brand-ink sm:size-14 ${color}`}>
              <Icon name="user" className="size-5 sm:size-8" />
            </span>
          ))}
        </div>
      )}
      {name === "scan" && (
        <div className="relative px-3 py-1">
          <div className="h-9 w-24 bg-[repeating-linear-gradient(90deg,#f5f5f5_0_2px,transparent_2px_5px,#f5f5f5_5px_9px,transparent_9px_11px)] sm:h-16 sm:w-36" />
          <span className="art-beam absolute inset-x-0 top-1/2 h-0.5 bg-brand-cyan shadow-[0_0_10px_2px_var(--brand-cyan)]" />
        </div>
      )}
    </div>
  );
}
