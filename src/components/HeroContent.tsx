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
      <motion.div
        variants={item}
        className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-2 border-border sm:h-36 sm:w-36"
      >
        <div className="absolute -inset-1 -z-10 animate-blob rounded-full bg-gradient-to-br from-violet via-pink to-cyan opacity-60 blur-xl" />
        {avatarExists ? (
          <Image
            src="/avatar.jpg"
            alt={profile.name}
            fill
            sizes="144px"
            className="object-cover"
            priority
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet via-pink to-cyan text-3xl font-bold text-black">
            GZ
          </div>
        )}
      </motion.div>

      <motion.div variants={item}>
        <RoleTyper />
      </motion.div>

      <div className="space-y-4">
        <motion.p variants={item} className="font-mono text-sm text-muted">
          📍 {profile.location} · {profile.age} anos
        </motion.p>
        <motion.h1 variants={item} className="text-4xl font-bold tracking-tight sm:text-6xl">
          Olá, eu sou{" "}
          <span className="gradient-text">{profile.name}</span>
        </motion.h1>
        <motion.p variants={item} className="mx-auto max-w-2xl text-lg text-muted sm:text-xl">
          {profile.role}, {profile.tagline}.
        </motion.p>
      </div>

      <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-4">
        <Magnetic>
          <a
            href="#projetos"
            className="inline-block rounded-full bg-gradient-to-r from-violet to-pink px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-105"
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
