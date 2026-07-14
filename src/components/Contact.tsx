import { Mail, MessageCircle } from "lucide-react";
import { profile } from "@/data/profile";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./icons";

const links = [
  {
    label: "E-mail",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    color: "text-cyan border-cyan/30 hover:shadow-cyan/20",
  },
  {
    label: "WhatsApp",
    value: profile.phoneDisplay,
    href: profile.social.whatsapp,
    icon: MessageCircle,
    color: "text-lime border-lime/30 hover:shadow-lime/20",
  },
  {
    label: "GitHub",
    value: "Zaion07",
    href: profile.social.github,
    icon: GithubIcon,
    color: "text-violet border-violet/30 hover:shadow-violet/20",
  },
  {
    label: "LinkedIn",
    value: "gabriel-zaion",
    href: profile.social.linkedin,
    icon: LinkedinIcon,
    color: "text-pink border-pink/30 hover:shadow-pink/20",
  },
  {
    label: "Instagram",
    value: "@gabrielzaion7",
    href: profile.social.instagram,
    icon: InstagramIcon,
    color: "text-pink border-pink/30 hover:shadow-pink/20",
  },
];

export default function Contact() {
  return (
    <section id="contato" className="mx-auto max-w-5xl px-6 py-24">
      <Reveal className="shape-card relative overflow-hidden border border-violet/25 bg-surface px-6 py-16 text-center sm:px-12">
        <div
          className="blob-mask animate-blob pointer-events-none absolute -bottom-24 left-1/2 h-72 w-[32rem] -translate-x-1/2 bg-gradient-to-r from-violet/25 via-pink/25 to-orange/20 blur-3xl"
          aria-hidden
        />
        <div className="relative">
          <h2 className="text-sm font-mono uppercase tracking-widest text-cyan">
            Contato
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-2xl font-medium text-foreground sm:text-3xl">
            Vamos conversar sobre o próximo projeto?
          </p>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {links.map((link) => (
              <Magnetic key={link.label} strength={0.25}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`shape-card-alt group flex h-full flex-col items-center gap-3 border bg-background px-4 py-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${link.color}`}
                >
                  <link.icon
                    size={22}
                    strokeWidth={1.75}
                    className="transition-transform duration-300 group-hover:scale-110"
                  />
                  <div>
                    <p className="text-xs font-semibold text-foreground">{link.label}</p>
                    <p className="mt-0.5 break-all text-[11px] text-muted">{link.value}</p>
                  </div>
                </a>
              </Magnetic>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
