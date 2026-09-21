import { useActiveSection } from "@/hooks/useActiveSection";
import { SECTIONS } from "@/lib/constants";
import { sectionLabel } from "@/lib/helpers";
import { cn } from "@/lib/utils";

export function SectionRail() {
  const { section, pastHero } = useActiveSection();

  return (
    <nav
      aria-label="Sections"
      className={cn(
        "group fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end transition-opacity duration-400 sm:flex",
        pastHero ? "opacity-100" : "pointer-events-none opacity-0",
      )}
    >
      {SECTIONS.map((id) => {
        const active = section === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            title={sectionLabel(id)}
            className="group/item flex items-center gap-3 py-0.5"
          >
            <span
              className={cn(
                "text-meta tracking-wide opacity-0 transition-[opacity,color] duration-250 group-hover:opacity-100",
                active
                  ? "text-sand-50"
                  : "text-sand-600 group-hover/item:text-sand-50",
              )}
            >
              {sectionLabel(id)}
            </span>
            <span
              className={cn(
                "h-0.5 transition-all duration-300",
                active
                  ? "w-5 bg-amber"
                  : "w-3 bg-ink-600 group-hover/item:bg-sand-500",
              )}
            />
          </a>
        );
      })}
    </nav>
  );
}
