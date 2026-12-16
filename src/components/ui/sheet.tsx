import type { ReactNode } from "react";

// Alternating paper/night sheets. A night sheet's background grows from a
// rounded card into full bleed as it scrolls into view (CSS scroll animation,
// disabled automatically under prefers-reduced-motion).
export function Sheet({
  tone,
  morph = false,
  children,
  id,
  className = "",
}: {
  tone: "paper" | "night";
  morph?: boolean;
  children: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <section id={id} data-tone={tone} className={`sheet ${className}`}>
      {morph ? <div className="sheet-bg morph-bg" aria-hidden="true" /> : null}
      <div className="relative w-full">{children}</div>
    </section>
  );
}
