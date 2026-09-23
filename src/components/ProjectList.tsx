import { useState, type CSSProperties } from "react";
import type { PROJECTS } from "@/lib/projects";
import { cn } from "@/lib/utils";

type Project = Omit<(typeof PROJECTS)[number], "image"> & { image: string };

const isWide = () => window.matchMedia("(min-width: 900px)").matches;

// Rows enter one after the other, see [data-reveal] in global.css.
const revealDelay = (i: number) =>
  ({ "--delay": `${i * 100}ms` }) as CSSProperties;

const Description = ({ project }: { project: Project }) => (
  <div className="grid gap-5">
    <p className="text-caption text-pretty text-sand-400">
      {project.description}
    </p>
    <ul
      aria-label="Stack"
      className="flex flex-wrap items-baseline gap-y-2 border-t border-ink-800 pt-4 text-eyebrow tracking-wider text-sand-500 uppercase"
    >
      {project.stack.map((tech, i) => (
        <li
          key={tech}
          className="animate-fade-up before:px-2.5 before:text-amber/60 before:content-['/'] first:before:hidden"
          style={{ animationDelay: `${150 + i * 60}ms` }}
        >
          {tech}
        </li>
      ))}
    </ul>
  </div>
);

export function ProjectList({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const current = projects[active];

  return (
    <div className="grid items-start wide:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] wide:gap-14">
      <ol>
        {projects.map((project, i) => {
          const isActive = i === active;
          return (
            <li
              key={project.title}
              onMouseEnter={() => isWide() && setActive(i)}
              onClick={() => setActive(i)}
              data-reveal
              style={revealDelay(i)}
              className="group"
            >
              <div className="relative grid grid-cols-[48px_minmax(0,1fr)] items-baseline gap-x-6 py-6 transition-transform duration-300 wide:group-hover:translate-x-3">
                <span
                  className={cn(
                    "font-display text-eyebrow transition-colors duration-300",
                    isActive ? "text-amber" : "text-sand-600",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-2.5">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isActive}
                      className={cn(
                        "text-left font-display text-h3 font-medium transition-colors duration-300 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                        isActive ? "text-sand-100" : "text-sand-700",
                      )}
                    >
                      {project.title}
                    </button>
                  </h3>
                  <span className="flex flex-wrap items-baseline gap-3.5 text-meta tracking-normal text-sand-600">
                    <span>{project.meta}</span>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener"
                      onClick={(e) => e.stopPropagation()}
                      className="text-amber transition-colors hover:text-amber-hover wide:after:absolute wide:after:inset-0"
                    >
                      See it live
                    </a>
                  </span>
                </div>
                <div
                  inert={!isActive}
                  className={cn(
                    "col-start-2 grid transition-[grid-template-rows,opacity] duration-500 ease-reveal wide:hidden",
                    isActive
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="grid gap-3.5 pt-8">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener"
                        onClick={(e) => e.stopPropagation()}
                        className="block overflow-hidden rounded-md border border-ink-700"
                      >
                        <img
                          src={project.image}
                          alt={project.alt}
                          loading="lazy"
                          className="aspect-4/3 w-full object-cover object-top"
                        />
                      </a>
                      <Description project={project} />
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div
        data-reveal
        style={revealDelay(1)}
        className="sticky top-24 hidden flex-col gap-5 wide:flex"
      >
        <a
          href={current.url}
          target="_blank"
          rel="noopener"
          className="aspect-4/3 overflow-hidden rounded-lg border border-ink-700 bg-ink-975 shadow-preview"
        >
          <img
            key={current.image}
            src={current.image}
            alt={current.alt}
            className="size-full animate-fade-in object-cover object-top"
          />
        </a>
        <div key={current.title} className="min-h-24 animate-fade-up">
          <Description project={current} />
        </div>
      </div>
    </div>
  );
}
