import fs from "fs";
import path from "path";
import HeroSpotlight from "./HeroSpotlight";
import HeroContent from "./HeroContent";

function hasAvatar() {
  return fs.existsSync(path.join(process.cwd(), "public", "avatar.jpg"));
}

export default function Hero() {
  const avatarExists = hasAvatar();

  return (
    <section id="top" className="relative overflow-hidden bg-grid px-6 pt-20 pb-24 sm:pt-28 sm:pb-32">
      <div
        className="animate-blob pointer-events-none absolute -top-40 left-1/2 h-96 w-[36rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-violet/30 via-pink/30 to-cyan/30 blur-3xl"
        aria-hidden
      />
      <HeroSpotlight>
        <HeroContent avatarExists={avatarExists} />
      </HeroSpotlight>
    </section>
  );
}
