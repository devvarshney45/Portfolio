import { useEffect, useState } from "react";

export const Preloader = () => {
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setDone(true), 1800);
    const t2 = setTimeout(() => setHidden(true), 2300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] transition-opacity duration-500 ${
        done ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-5 px-4 text-center">
        <span className="font-display text-8xl sm:text-9xl font-black tracking-tighter text-red-500 drop-shadow-[0_0_32px_rgba(239,68,68,0.7)] animate-pulse">
          DV
        </span>
        <div className="h-0.5 w-44 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-full origin-left bg-red-500 transition-transform duration-[1800ms] ease-out" />
        </div>
        <p className="font-mono-tech text-xs sm:text-sm uppercase tracking-[0.28em] text-[#D1D5DB]">
          FULL STACK AI &amp; iOS DEVELOPER
        </p>
      </div>
    </div>
  );
};
