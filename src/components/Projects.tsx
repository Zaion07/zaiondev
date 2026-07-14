import { projects } from "@/data/profile";
import Reveal from "./Reveal";

const accents = [
  { border: "border-violet/25 hover:shadow-violet/15", tag: "text-violet" },
  { border: "border-orange/25 hover:shadow-orange/15", tag: "text-orange" },
  { border: "border-cyan/25 hover:shadow-cyan/15", tag: "text-cyan" },
  { border: "border-pink/25 hover:shadow-pink/15", tag: "text-pink" },
];

export default function Projects() {
  return (
    <section id="projetos" className="mx-auto max-w-5xl px-6 py-20">
      <Reveal>
        <h2 className="text-sm font-mono uppercase tracking-widest text-violet">
          Projetos
        </h2>
        <p className="mt-4 max-w-2xl text-2xl font-medium text-foreground sm:text-3xl">
          Coisas que eu construí
        </p>
      </Reveal>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {projects.map((project, i) => {
          const accent = accents[i % accents.length];
          return (
            <Reveal key={project.name} delay={i * 0.12}>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className={`glow-card group flex h-full flex-col justify-between border bg-surface p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-2xl ${
                  i % 2 === 0 ? "shape-card" : "shape-card-alt"
                } ${accent.border}`}
              >
                <div>
                  <h3 className="w-fit bg-gradient-to-r from-violet via-pink to-cyan bg-clip-text text-xl font-semibold text-foreground transition-colors duration-300 group-hover:text-transparent">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-surface-2 px-3 py-1 text-xs text-muted transition-colors group-hover:text-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span
                    className={`font-mono text-xs opacity-80 transition-all group-hover:translate-x-1 group-hover:opacity-100 ${accent.tag}`}
                  >
                    GitHub →
                  </span>
                </div>
              </a>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
