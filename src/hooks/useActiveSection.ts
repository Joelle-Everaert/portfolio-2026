import { useEffect, useState } from "react";
import { SECTIONS, type Section } from "@/lib/constants";

function visibleHeight(el: HTMLElement) {
  const { top, bottom } = el.getBoundingClientRect();
  return Math.max(0, Math.min(bottom, window.innerHeight) - Math.max(top, 0));
}

export function useActiveSection() {
  const [section, setSection] = useState<Section>("intro");
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const update = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      let best: Section = SECTIONS[0];
      let bestHeight = -1;
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const height = visibleHeight(el);
        if (height > bestHeight) {
          best = id;
          bestHeight = height;
        }
      }

      setSection(atBottom ? SECTIONS[SECTIONS.length - 1] : best);

      const intro = document.getElementById("intro");
      setPastHero(
        !!intro &&
          intro.getBoundingClientRect().bottom < window.innerHeight / 2,
      );
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return { section, pastHero };
}
