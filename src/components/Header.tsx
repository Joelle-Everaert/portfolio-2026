import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useActiveSection } from "@/hooks/useActiveSection";
import { SECTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const label = (id: string) => id[0].toUpperCase() + id.slice(1);

const bar = "h-0.5 w-6 rounded-[1px] bg-sand-300";

export function Header() {
  const { section } = useActiveSection();
  const [open, setOpen] = useState(false);

  const links = SECTIONS.map((id) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={() => setOpen(false)}
      className={cn(
        "transition-colors duration-300 hover:text-sand-50",
        section === id ? "text-amber" : "text-sand-500",
      )}
    >
      {label(id)}
    </a>
  ));

  return (
    <header className="sticky top-0 z-40 animate-rise bg-ink-950 [animation-delay:100ms] [animation-duration:800ms] sm:static sm:bg-transparent">
      <nav className="relative mx-auto flex max-w-shell items-center justify-end px-5 py-4 text-[13px] sm:px-8 sm:py-7 sm:text-sm">
        <div className="hidden items-center gap-7 sm:flex">{links}</div>

        <Button
          variant="ghost"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="-mr-2.5 size-11 flex-col items-end gap-[5px] p-0 hover:bg-transparent sm:hidden"
        >
          <span
            className={cn(
              bar,
              "transition-transform duration-300",
              open && "translate-y-[7px] rotate-45",
            )}
          />
          <span
            className={cn(
              bar,
              "transition-opacity duration-200",
              open && "opacity-0",
            )}
          />
          <span
            className={cn(
              bar,
              "transition-transform duration-300",
              open && "-translate-y-[7px] -rotate-45",
            )}
          />
        </Button>

        {open && (
          <div className="absolute top-full right-0 flex w-[180px] flex-col gap-[18px] rounded-[10px] border border-ink-700 bg-ink-900 px-5 py-4 shadow-panel sm:hidden">
            {links}
          </div>
        )}
      </nav>
    </header>
  );
}
