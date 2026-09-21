import { useEffect, useRef, useState } from "react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { SECTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const label = (id: string) => id[0].toUpperCase() + id.slice(1);

const bar =
  "h-0.5 w-6 rounded-[1px] bg-sand-300 transition-all duration-300 group-hover:bg-sand-50";

export function Header() {
  const { section } = useActiveSection();
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (
        e instanceof KeyboardEvent
          ? e.key === "Escape"
          : !navRef.current?.contains(e.target as Node)
      )
        setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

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
      <nav
        ref={navRef}
        className="relative mx-auto flex max-w-shell items-center justify-end px-5 py-4 text-[13px] sm:px-8 sm:py-7 sm:text-sm"
      >
        <div className="hidden items-center gap-7 sm:flex">{links}</div>

        <button
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="group -mr-2.5 flex size-11 cursor-pointer flex-col items-end justify-center gap-[5px] outline-none [-webkit-tap-highlight-color:transparent] focus-visible:ring-3 focus-visible:ring-ring/50 sm:hidden"
        >
          <span className={cn(bar, open && "translate-y-[7px] rotate-45")} />
          <span className={cn(bar, open && "opacity-0")} />
          <span className={cn(bar, open && "-translate-y-[7px] -rotate-45")} />
        </button>

        {open && (
          <div className="absolute top-full right-0 flex w-[180px] flex-col gap-[18px] rounded-[10px] border border-ink-700 bg-ink-900 px-5 py-4 shadow-panel sm:hidden">
            {links}
          </div>
        )}
      </nav>
    </header>
  );
}
