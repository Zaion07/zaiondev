import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";
import Reveal from "./Reveal";
import { GithubIcon } from "./icons";

export default function About() {
  return (
    <section id="sobre" className="mx-auto max-w-5xl px-6 py-20">
      <Reveal>
        <h2 className="text-sm font-mono uppercase tracking-widest text-cyan">
          Sobre
        </h2>
        <p className="mt-4 max-w-3xl text-2xl font-medium leading-snug text-foreground sm:text-3xl">
          Construindo soluções que unem <span className="gradient-text">lógica</span> e{" "}
          <span className="gradient-text">design</span>.
        </p>
      </Reveal>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Reveal delay={0.05} className="sm:col-span-2 lg:row-span-2">
          <div className="glow-card h-full rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              {profile.bio}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex h-full items-center gap-3 rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-cyan/40">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan/10 text-cyan">
              <MapPin size={18} strokeWidth={1.75} />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">{profile.location}</p>
              <p className="text-xs text-muted">{profile.age} anos</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="flex h-full items-center gap-3 rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-violet/40">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet/10 text-violet">
              <GraduationCap size={18} strokeWidth={1.75} />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">Ciência da Computação</p>
              <p className="text-xs text-muted">URI - Santiago (RS)</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="flex h-full items-center gap-3 rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-lime/40">
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lime/10 text-lime">
              <Sparkles size={18} strokeWidth={1.75} />
              <span className="absolute right-0 top-0 h-2 w-2 animate-pulse rounded-full bg-lime" />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">Aberto a oportunidades</p>
              <p className="text-xs text-muted">Estágio & freelas</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <a
            href={profile.social.github}
            target="_blank"
            rel="noreferrer"
            className="group flex h-full items-center gap-3 rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-pink/40"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pink/10 text-pink transition-transform group-hover:rotate-6">
              <GithubIcon size={18} />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">@Zaion07</p>
              <p className="text-xs text-muted">Ver no GitHub</p>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
