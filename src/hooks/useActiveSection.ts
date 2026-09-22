import { useEffect, useState } from "react";
import { SECTIONS, type Section } from "@/lib/sections";

export function useActiveSection() {
  const [section, setSection] = useState<Section>("intro");
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const update = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      // The active section is the last one whose top has crossed 40% of the viewport.
      let current: Section = SECTIONS[0];
      for (const id of SECTIONS) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= window.innerHeight * 0.4) current = id;
      }

      setSection(atBottom ? SECTIONS[SECTIONS.length - 1] : current);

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
