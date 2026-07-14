export default function BackgroundFX() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="animate-blob absolute left-[8%] top-[8%] h-72 w-72 rounded-full bg-violet/20 blur-[100px]" />
      <div
        className="animate-blob absolute right-[6%] top-[30%] h-80 w-80 rounded-full bg-pink/20 blur-[110px]"
        style={{ animationDelay: "-7s" }}
      />
      <div
        className="animate-blob absolute bottom-[10%] left-[28%] h-72 w-72 rounded-full bg-cyan/15 blur-[100px]"
        style={{ animationDelay: "-13s" }}
      />
      <div className="bg-noise absolute inset-0" />
    </div>
  );
}
