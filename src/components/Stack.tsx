import { stack } from "@/data/profile";
import Reveal from "./Reveal";

const colorMap: Record<string, string> = {
  violet: "border-violet/40 bg-violet/5 text-violet hover:bg-violet/15 hover:shadow-violet/20",
  pink: "border-pink/40 bg-pink/5 text-pink hover:bg-pink/15 hover:shadow-pink/20",
  cyan: "border-cyan/40 bg-cyan/5 text-cyan hover:bg-cyan/15 hover:shadow-cyan/20",
  lime: "border-lime/40 bg-lime/5 text-lime hover:bg-lime/15 hover:shadow-lime/20",
};

const marqueeItems = [...stack, ...stack];

export default function Stack() {
  return (
    <section id="stack" className="py-20">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <h2 className="text-sm font-mono uppercase tracking-widest text-pink">
            Stack
          </h2>
          <p className="mt-4 max-w-2xl text-2xl font-medium text-foreground sm:text-3xl">
            Tecnologias que uso no dia a dia
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {stack.map((tech) => (
              <span
                key={tech.name}
                className={`rounded-full border px-4 py-2 text-sm font-medium shadow-[0_0_0_0] transition-all hover:-translate-y-0.5 hover:shadow-lg ${colorMap[tech.color]}`}
              >
                {tech.name}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.15} className="marquee-mask mt-10 overflow-hidden border-y border-border/60 py-4">
        <div className="animate-marquee flex w-max gap-10 font-mono text-sm text-muted">
          {marqueeItems.map((tech, i) => (
            <span key={`${tech.name}-${i}`} className="flex items-center gap-2 whitespace-nowrap">
              <span className="text-cyan">{"</>"}</span>
              {tech.name}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
