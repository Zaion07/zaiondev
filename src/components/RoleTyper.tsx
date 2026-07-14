"use client";

import { useEffect, useState } from "react";

const phrases = [
  "Ciência da Computação",
  "Desenvolvedor Fullstack",
  "Python · TypeScript · Kotlin",
  "sempre aprendendo algo novo",
];

export default function RoleTyper() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIndex];
    const typingSpeed = deleting ? 35 : 60;

    if (!deleting && text === current) {
      const pause = setTimeout(() => setDeleting(true), 1600);
      return () => clearTimeout(pause);
    }

    if (deleting && text === "") {
      setDeleting(false);
      setPhraseIndex((i) => (i + 1) % phrases.length);
      return;
    }

    const timeout = setTimeout(() => {
      setText((t) =>
        deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)
      );
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [text, deleting, phraseIndex]);

  return (
    <p className="font-mono text-sm text-cyan sm:text-base">
      <span className="text-muted">$</span> {text}
      <span className="animate-blink ml-0.5 inline-block h-4 w-[2px] -translate-y-[1px] bg-cyan align-middle" />
    </p>
  );
}
