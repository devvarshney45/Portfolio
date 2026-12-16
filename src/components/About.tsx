import {
  Award,
  BookOpen,
  Cloud,
  Code2,
  Coffee,
  Download,
  GraduationCap,
  Heart,
  Sparkles,
  Users,
} from "lucide-react";

const infoCards = [
  {
    icon: GraduationCap,
    title: "Academic Excellence",
    line1: "B.Tech CSE at Ajay Kumar Garg Engineering College",
    line2: "CGPA: 8.5/10 · Expected: May 2028",
  },
  {
    icon: Users,
    title: "Community Impact",
    line1:
      "Backend Developer at Team Conatus (AKGEC) & IIT Delhi Hackathon Finalist (Devcation 2026).",
  },
  {
    icon: Award,
    title: "Technical Expertise",
    line1:
      "Specializing in Spring Boot, Node.js, React, Apache Kafka, AWS & AI Agents for high-performance systems.",
  },
];

export const About = () => {
  return (
    <section
      id="about"
      className="relative z-20 scroll-mt-20 border-t-2 border-red-500/50 bg-transparent pt-28 pb-10 sm:pt-32 sm:pb-12"
    >
      <div className="w-full px-4 sm:px-8">
        {/* Top Left-Aligned Header */}
        <div className="max-w-3xl mb-14 text-left">
          <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-red-500">
            01 // ABOUT ME
          </p>

          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-black uppercase tracking-tight text-[#F5F5F7]">
            The Story <span className="text-red-500">Behind</span> the Code
          </h2>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#D1D5DB]">
            A 3rd-year CSE student at AKGEC (CGPA 8.5) who ships production-grade
            systems, leads engineering teams, and builds AI-powered products.
          </p>
        </div>

        {/* Split Content: Left Cards & CTAs | Right Circular Portrait */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 max-w-xl space-y-5">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F5F7]">
              Full-Stack AI Developer &amp;{" "}
              <span className="text-[#A8AEBC]">Creative Problem Solver</span>
            </h3>

            <div className="space-y-4">
              {infoCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="card-3d-tilt rounded-2xl border border-white/15 bg-black/25 p-5 backdrop-blur-md flex items-start gap-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-500/30 bg-red-500/10 text-red-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-display text-base font-bold text-[#F5F5F7]">
                        {card.title}
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm text-[#D1D5DB]">
                        {card.line1}
                      </p>
                      {card.line2 && (
                        <p className="mt-0.5 font-mono-tech text-[11px] text-[#A8AEBC]">
                          {card.line2}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Small Trait Pills */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/30 px-3.5 py-1.5 font-mono-tech text-[11px] text-[#D1D5DB] backdrop-blur-sm">
                <Coffee className="h-3.5 w-3.5 text-red-400" />
                Always exploring
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/30 px-3.5 py-1.5 font-mono-tech text-[11px] text-[#D1D5DB] backdrop-blur-sm">
                <BookOpen className="h-3.5 w-3.5 text-red-400" />
                Continuous learner
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/30 px-3.5 py-1.5 font-mono-tech text-[11px] text-[#D1D5DB] backdrop-blur-sm">
                <Heart className="h-3.5 w-3.5 text-red-400" />
                Passionate builder
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 font-mono-tech text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(220,38,38,0.45)] transition-transform hover:scale-105"
              >
                <span>Let&apos;s Connect &gt;</span>
              </button>
              <a
                href="/My-Resume.pdf"
                download="DEV VARSHNEY RESUME.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/40 px-6 py-3 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#F5F5F7] backdrop-blur-sm transition-colors hover:border-red-500 hover:text-red-400"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Resume</span>
              </a>
            </div>
          </div>

          {/* Right Column: Bigger Circular Portrait flush right with crimson/obsidian background match */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end lg:-mt-16">
            <div className="relative flex h-80 w-80 sm:h-[420px] sm:w-[420px] items-center justify-center">
              {/* Outer Orbit Ring */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-red-500/40 animate-pulse"
              />
              {/* Circular Photo with Crimson/Black Flow Match */}
              <div className="relative h-72 w-72 sm:h-[380px] sm:w-[380px] overflow-hidden rounded-full border-2 border-red-500/60 bg-black/80 shadow-[0_0_70px_rgba(220,38,38,0.35)]">
                <img
                  src="/about-photo.jpg"
                  alt="Dev Varshney"
                  className="h-full w-full object-cover object-top brightness-95 contrast-110"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-black/70 via-transparent to-red-600/25 mix-blend-multiply"
                />
              </div>

              {/* Floating Tech Badges */}
              <div className="absolute right-2 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-[#F5F5F7] backdrop-blur-md shadow-lg">
                <Code2 className="h-4 w-4 text-red-400" />
              </div>
              <div className="absolute -left-2 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 font-mono-tech text-xs font-bold text-red-400 backdrop-blur-md shadow-lg">
                {"{}"}
              </div>
              <div className="absolute bottom-4 left-8 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-[#F5F5F7] backdrop-blur-md shadow-lg">
                <Cloud className="h-4 w-4 text-red-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
