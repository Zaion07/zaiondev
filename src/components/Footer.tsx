import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
import Logo from "./Logo";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./icons";

const socials = [
  { icon: GithubIcon, href: profile.social.github, label: "GitHub" },
  { icon: LinkedinIcon, href: profile.social.linkedin, label: "LinkedIn" },
  { icon: InstagramIcon, href: profile.social.instagram, label: "Instagram" },
  { icon: Mail, href: `mailto:${profile.email}`, label: "E-mail" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border/60 px-6 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <Logo />
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} · Santiago, RS
          </p>
        </div>
        <div className="flex items-center gap-2">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-all hover:-translate-y-0.5 hover:border-cyan hover:text-cyan"
            >
              <Icon size={16} strokeWidth={1.75} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
