import { education } from "@/data/profile";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experiencia" className="mx-auto max-w-5xl px-6 py-20">
      <Reveal>
        <h2 className="text-sm font-mono uppercase tracking-widest text-lime">
          Experiência
        </h2>
        <p className="mt-4 max-w-2xl text-2xl font-medium text-foreground sm:text-3xl">
          Formação & trajetória
        </p>
      </Reveal>

      <ol className="mt-10 space-y-8 border-l border-lime/30 pl-8">
        {education.map((item, i) => (
          <li key={item.title}>
            <Reveal delay={i * 0.1} className="relative">
              <span className="absolute -left-[2.35rem] top-1 h-3 w-3 animate-pulse rounded-full bg-gradient-to-r from-lime via-cyan to-violet" />
              <p className="font-mono text-xs uppercase tracking-wide text-cyan">
                {item.period}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="text-sm text-muted">{item.place}</p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
