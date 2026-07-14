export default function BackgroundFX() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="blob-mask animate-blob absolute left-[6%] top-[6%] h-80 w-80 bg-violet/25 blur-[100px]" />
      <div
        className="blob-mask animate-blob absolute right-[4%] top-[26%] h-96 w-96 bg-pink/22 blur-[110px]"
        style={{ animationDelay: "-7s" }}
      />
      <div
        className="blob-mask animate-blob absolute bottom-[8%] left-[24%] h-80 w-80 bg-cyan/18 blur-[100px]"
        style={{ animationDelay: "-13s" }}
      />
      <div
        className="blob-mask animate-blob absolute right-[22%] bottom-[-4%] h-72 w-72 bg-orange/18 blur-[110px]"
        style={{ animationDelay: "-4s" }}
      />
      <div
        className="blob-mask animate-blob absolute left-[42%] top-[42%] h-64 w-64 bg-yellow/12 blur-[110px]"
        style={{ animationDelay: "-18s" }}
      />
      <div className="bg-noise absolute inset-0" />
    </div>
  );
}
