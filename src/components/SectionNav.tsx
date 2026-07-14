"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "top", label: "Início" },
  { id: "sobre", label: "Sobre" },
  { id: "stack", label: "Stack" },
  { id: "projetos", label: "Projetos" },
  { id: "experiencia", label: "Experiência" },
  { id: "contato", label: "Contato" },
];

export default function SectionNav() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Navegação por seção"
      className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 lg:flex"
    >
      {sections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          className="group flex items-center gap-3"
        >
          <span className="pointer-events-none whitespace-nowrap rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-muted opacity-0 transition-all duration-200 group-hover:opacity-100">
            {section.label}
          </span>
          <span
            className={`h-2.5 w-2.5 rounded-full border transition-all duration-300 ${
              active === section.id
                ? "scale-125 border-transparent bg-gradient-to-br from-violet via-pink to-cyan"
                : "border-border bg-transparent group-hover:border-cyan"
            }`}
          />
        </a>
      ))}
    </nav>
  );
}
