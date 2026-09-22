import type { Section } from "@/lib/sections";

export const sectionLabel = (id: Section) => id[0].toUpperCase() + id.slice(1);

// Pair with `group` and `data-reveal` on the parent section, see Layout.astro.
// Stagger items with `style="--i: n"`, 150ms apart like the Hero.
export const REVEAL =
  "not-group-data-shown:opacity-0 group-data-shown:animate-rise group-data-shown:[animation-delay:calc(var(--reveal-delay,0s)_+_var(--i,0)*150ms)]";
