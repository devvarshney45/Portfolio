import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const leftLinks = [
  { label: "ABOUT", href: "#about" },
  { label: "EXPERIENCE", href: "#experience" },
];

const rightLinks = [
  { label: "PROJECTS", href: "#projects" },
  { label: "SKILLS", href: "#skills" },
];

export const Navigation = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-transparent">
      <div className="flex w-full items-center justify-between px-4 py-5 sm:px-6">
        {/* Left: Brand + EXPERIENCE & ABOUT */}
        <div className="flex items-center gap-8 xl:gap-12">
          <a
            href="#hero"
            className="font-mono-tech text-xs sm:text-sm font-bold tracking-[0.22em] text-[#F5F5F7] flex items-center gap-2.5 uppercase"
          >
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-red-500 shadow-[0_0_12px_#ef4444]" />
            <span>DEV VARSHNEY</span>
          </a>

          <nav className="hidden lg:flex items-center gap-8 xl:gap-12">
            {leftLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono-tech text-[11px] tracking-[0.2em] text-[#F5F5F7]/80 transition-colors hover:text-red-400"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right: PROJECTS & SKILLS + CONTACT */}
        <div className="flex items-center gap-8 xl:gap-12">
          <nav className="hidden lg:flex items-center gap-8 xl:gap-12">
            {rightLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono-tech text-[11px] tracking-[0.2em] text-[#F5F5F7]/80 transition-colors hover:text-red-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-red-500/80 px-4 py-1.5 font-mono-tech text-[11px] font-semibold tracking-[0.18em] text-red-400 transition-all hover:bg-red-600 hover:text-white hover:shadow-[0_0_18px_rgba(239,68,68,0.5)]"
          >
            <span>CONTACT</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setOpen((prev) => !prev)}
            className="lg:hidden rounded-full border border-white/20 bg-black/40 backdrop-blur-md p-2 text-[#F5F5F7] hover:border-red-500/60"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/10 bg-black/80 backdrop-blur-md px-4 py-4 space-y-2">
          {[...leftLinks, ...rightLinks].map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2 font-mono-tech text-xs tracking-[0.18em] text-[#F5F5F7]/80 hover:bg-white/5 hover:text-red-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-red-500/80 px-4 py-2 font-mono-tech text-xs tracking-[0.18em] text-red-400"
          >
            <span>CONTACT</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </header>
  );
};
