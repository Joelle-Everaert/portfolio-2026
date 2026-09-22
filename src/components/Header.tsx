import { useEffect, useRef, useState } from "react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { CV, SOCIALS } from "@/lib/contact";
import { sectionLabel } from "@/lib/helpers";
import { SECTIONS } from "@/lib/sections";
import { cn } from "@/lib/utils";

const bar = "h-0.5 rounded-[1px] transition-all duration-300";
// The global amber focus ring is invisible on the amber drawer.
const drawerFocus =
  "rounded-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink-950";
const drawerLink = cn(
  "opacity-70 transition-opacity hover:opacity-100 focus-visible:opacity-100",
  drawerFocus,
);

export function Header() {
  const { section } = useActiveSection();
  const [open, setOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const main = document.querySelector("main");
    root.style.overflow = "hidden";
    main?.setAttribute("inert", "");
    const close = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      // The drawer becomes inert, so focus would otherwise be lost.
      burgerRef.current?.focus();
    };
    document.addEventListener("keydown", close);
    return () => {
      root.style.overflow = "";
      main?.removeAttribute("inert");
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const barColor = open ? "bg-ink-950" : "bg-sand-300 group-hover:bg-sand-50";

  return (
    // No transform on the header itself: it would trap the fixed menu drawer inside it.
    <header className="sticky top-0 z-40 bg-ink-950 sm:static sm:bg-transparent">
      {/* The nav comes first so the burger button precedes the drawer links in tab order. */}
      <nav className="relative z-10 mx-auto flex max-w-shell animate-rise items-center justify-end px-5 py-4 [animation-delay:100ms] sm:px-8 sm:py-7 sm:text-base">
        <div className="hidden items-center gap-7 sm:flex">
          {SECTIONS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={cn(
                "transition-colors duration-300 hover:text-sand-50",
                section === id ? "text-amber" : "text-sand-500",
              )}
            >
              {sectionLabel(id)}
            </a>
          ))}
        </div>

        <button
          ref={burgerRef}
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className={cn(
            "group -mr-2.5 flex size-11 cursor-pointer flex-col items-end justify-center gap-[5px] outline-none [-webkit-tap-highlight-color:transparent] focus-visible:ring-3 sm:hidden",
            open
              ? "focus-visible:ring-ink-950/50"
              : "focus-visible:ring-ring/50",
          )}
        >
          <span
            className={cn(
              bar,
              "w-6",
              barColor,
              open && "translate-y-[7px] rotate-45",
            )}
          />
          <span className={cn(bar, "w-4", barColor, open && "opacity-0")} />
          <span
            className={cn(
              bar,
              "w-6",
              barColor,
              open && "-translate-y-[7px] -rotate-45",
            )}
          />
        </button>
      </nav>

      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={cn(
          "fixed inset-0 bg-ink-975 transition-opacity duration-400 sm:hidden",
          open ? "opacity-55" : "pointer-events-none opacity-0",
        )}
      />

      <div
        inert={!open}
        className={cn(
          "fixed inset-y-0 right-0 flex w-[82%] max-w-105 flex-col justify-between bg-amber px-7 pt-22 pb-9 text-ink-950 transition-transform duration-500 ease-reveal sm:hidden",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <ol>
          {SECTIONS.map((id, i) => {
            const active = section === id;
            return (
              <li
                key={id}
                className={cn(
                  "transition-[translate,opacity] duration-500 ease-reveal",
                  open
                    ? "translate-x-0 opacity-100"
                    : "translate-x-7.5 opacity-0",
                )}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center justify-between border-b border-ink-950/25 py-4 transition-colors duration-300",
                    active
                      ? "text-ink-950"
                      : "text-ink-950/80 hover:text-ink-950",
                    drawerFocus,
                  )}
                >
                  <span
                    className={cn(
                      "font-display text-h3",
                      active ? "font-semibold" : "font-normal",
                    )}
                  >
                    {sectionLabel(id)}
                  </span>
                  <span
                    className={cn(
                      "font-display text-eyebrow",
                      !active && "opacity-70",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>

        <div
          className={cn(
            "flex justify-between gap-6 text-small transition-opacity delay-350 duration-400",
            open ? "opacity-100" : "opacity-0",
          )}
        >
          <span className="flex gap-6">
            {SOCIALS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener"
                className={drawerLink}
              >
                {label}
              </a>
            ))}
          </span>
          <a href={CV} target="_blank" rel="noopener" className={drawerLink}>
            Download CV →
          </a>
        </div>
      </div>
    </header>
  );
}
