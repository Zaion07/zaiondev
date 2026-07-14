export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`group inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet via-pink to-cyan font-display text-sm font-bold text-black shadow-lg shadow-pink/20 transition-transform duration-300 group-hover:rotate-[8deg] group-hover:scale-105">
        GZ
      </span>
      <span className="font-display text-base font-semibold tracking-tight text-foreground">
        gabriel<span className="text-pink">.</span>zaion
      </span>
    </span>
  );
}
