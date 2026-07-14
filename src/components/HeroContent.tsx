"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { profile } from "@/data/profile";
import RoleTyper from "./RoleTyper";
import Magnetic from "./Magnetic";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function HeroContent({ avatarExists }: { avatarExists: boolean }) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="relative mx-auto flex max-w-5xl flex-col items-center gap-8 text-center"
    >
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-center sm:gap-8">
        <motion.div variants={item} className="relative shrink-0">
          <div className="relative">
            <div className="absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-br from-violet via-pink to-orange opacity-80 blur-lg" />
            <div className="relative h-36 w-36 overflow-hidden rounded-2xl border-4 border-background shadow-2xl sm:h-44 sm:w-44">
              {avatarExists ? (
                <Image
                  src="/avatar.jpg"
                  alt={profile.name}
                  fill
                  sizes="176px"
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet via-pink to-orange text-3xl font-bold text-black">
                  GZ
                </div>
              )}
            </div>
          </div>
          <span className="absolute -right-3 -top-3 rotate-12 rounded-2xl bg-yellow px-3 py-1.5 text-xl shadow-lg shadow-yellow/30">
            💻
          </span>
          <span className="absolute -bottom-2 -left-6 -rotate-6 whitespace-nowrap rounded-full border-2 border-background bg-lime px-3 py-1 text-[11px] font-bold text-black shadow-lg shadow-lime/30">
            aberto a oportunidades
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="text-4xl font-bold tracking-tight sm:text-6xl"
        >
          Olá, eu sou{" "}
          <span className="gradient-text">{profile.name}</span>
        </motion.h1>
      </div>

      <motion.div variants={item}>
        <RoleTyper />
      </motion.div>

      <div className="space-y-4">
        <motion.p variants={item} className="font-mono text-sm text-muted">
          📍 {profile.location} · {profile.age} anos
        </motion.p>
        <motion.p variants={item} className="mx-auto max-w-2xl text-lg text-muted sm:text-xl">
          {profile.role}, {profile.tagline}.
        </motion.p>
      </div>

      <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-4">
        <Magnetic>
          <a
            href="#projetos"
            className="inline-block rounded-full bg-gradient-to-r from-pink via-orange to-yellow px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-105"
          >
            Ver projetos
          </a>
        </Magnetic>
        <Magnetic>
          <a
            href="#contato"
            className="inline-block rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-cyan hover:text-cyan"
          >
            Fale comigo
          </a>
        </Magnetic>
      </motion.div>
    </motion.div>
  );
}
