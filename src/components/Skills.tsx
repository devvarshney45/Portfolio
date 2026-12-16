import { useEffect, useRef, useState } from "react";

type SkillDomain = "ALL" | "BACKEND & AI" | "FRONTEND" | "iOS & FLUTTER";

interface SkillItem {
  domain: Exclude<SkillDomain, "ALL">;
  category: string;
  name: string;
  desc: string;
  logo: string;
}

const allSkills: SkillItem[] = [
  {
    domain: "BACKEND & AI",
    category: "BACKEND ARCHITECTURE",
    name: "SPRING BOOT",
    desc: "20+ PRODUCTION REST APIS, ROUND-ROBIN LEAD ROUTING & RBI/DPDP COMPLIANCE",
    logo: "https://cdn.simpleicons.org/springboot/6DB33F",
  },
  {
    domain: "BACKEND & AI",
    category: "EVENT STREAMING",
    name: "APACHE KAFKA",
    desc: "MICROSERVICES BEHIND API GATEWAY WITH ASYNC EVENT-DRIVEN COMMUNICATION",
    logo: "https://cdn.simpleicons.org/apachekafka/FFFFFF",
  },
  {
    domain: "BACKEND & AI",
    category: "AI & AGENTIC SYSTEMS",
    name: "RAG & AI AGENTS",
    desc: "GROQ LLM, HUGGINGFACE SENTENCE-TRANSFORMERS & FAISS VECTOR SEARCH",
    logo: "https://cdn.simpleicons.org/huggingface/FFD21E",
  },
  {
    domain: "BACKEND & AI",
    category: "RUNTIME & APIS",
    name: "NODE.JS & FASTAPI",
    desc: "HIGH-CONCURRENCY REST & WEBSOCKET SERVERS WITH REDIS CACHING",
    logo: "https://cdn.simpleicons.org/nodedotjs/339933",
  },
  {
    domain: "FRONTEND",
    category: "FRONTEND & 3D MOTION",
    name: "REACT & NEXT.JS",
    desc: "CRED-INSPIRED UI, GSAP ANIMATIONS, THREE.JS & REAL-TIME WEBSOCKETS",
    logo: "https://cdn.simpleicons.org/react/61DAFB",
  },
  {
    domain: "FRONTEND",
    category: "TYPE SAFETY",
    name: "TYPESCRIPT",
    desc: "STRICT TYPE-SAFE SCHEMAS & ENTERPRISE CODEBASE SCALABILITY",
    logo: "https://cdn.simpleicons.org/typescript/3178C6",
  },
  {
    domain: "iOS & FLUTTER",
    category: "NATIVE iOS",
    name: "SWIFT & SWIFTUI",
    desc: "SWIFTDATA OFFLINE SYNC, MVVM ARCHITECTURE & STREAMING APIS",
    logo: "https://cdn.simpleicons.org/swift/F05138",
  },
  {
    domain: "iOS & FLUTTER",
    category: "CROSS-PLATFORM",
    name: "FLUTTER & PLAY STORE",
    desc: "DEPLOYED PLAY STORE APPS USED BY REAL-TIME USERS",
    logo: "https://cdn.simpleicons.org/flutter/02569B",
  },
  {
    domain: "BACKEND & AI",
    category: "CLOUD & DATABASES",
    name: "AWS EC2 & POSTGRES",
    desc: "99.5% UPTIME, RATE LIMITING, OTP/RECAPTCHA HARDENING & NEON POSTGRES",
    logo: "https://cdn.simpleicons.org/postgresql/4169E1",
  },
];

const domains: SkillDomain[] = ["ALL", "BACKEND & AI", "FRONTEND", "iOS & FLUTTER"];

export const Skills = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const [selectedDomain, setSelectedDomain] = useState<SkillDomain>("ALL");
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredSkills =
    selectedDomain === "ALL"
      ? allSkills
      : allSkills.filter((s) => s.domain === selectedDomain);

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedDomain]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.min(Math.max(-rect.top / scrollable, 0), 0.9999);
      setActiveIndex(Math.floor(progress * filteredSkills.length));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [filteredSkills.length]);

  const active = filteredSkills[activeIndex] ?? filteredSkills[0];

  return (
    <section
      ref={containerRef}
      id="skills"
      className="relative z-20 h-[240vh] border-t-2 border-red-500/70 bg-transparent"
    >
      <div className="sticky top-0 w-full pt-12 sm:pt-16 pb-10 px-4 sm:px-8 overflow-hidden border-b-2 border-red-500/70">
          {/* Top Header + Domain Filter Pills */}
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-red-500">
                04 // SKILLS
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-4xl font-black uppercase tracking-wider text-[#F5F5F7]">
                TECHNOLOGIES I <span className="text-red-500">WORK WITH.</span>
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-2 rounded-2xl border border-white/15 bg-black/35 p-1.5 backdrop-blur-md">
              {domains.map((domain) => {
                const isSelected = selectedDomain === domain;
                return (
                  <button
                    key={domain}
                    type="button"
                    onClick={() => setSelectedDomain(domain)}
                    className={`rounded-xl px-3.5 py-1.5 font-mono-tech text-[11px] font-bold tracking-wider transition-all ${
                      isSelected
                        ? "bg-red-600 text-white shadow-[0_0_14px_rgba(220,38,38,0.5)]"
                        : "text-[#A8AEBC] hover:text-white"
                    }`}
                  >
                    {domain}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Left: Active Skill Details | Right: Bigger 3D Stacked Logo Cards */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-black/30 px-3.5 py-1 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-red-400 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500" />[{" "}
                {active.category} ]
              </span>

              <h3 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-[#F5F5F7]">
                {active.name}
              </h3>

              <p className="max-w-md font-mono-tech text-xs sm:text-sm leading-relaxed text-[#D1D5DB]">
                {active.desc}
              </p>

              <p className="pt-3 font-mono-tech text-[11px] text-red-400/80">
                0{activeIndex + 1} / 0{filteredSkills.length} · CLICK CARD TO CYCLE
              </p>
            </div>

            {/* Right: Bigger 3D Stacked Cards flush right */}
            <div className="lg:col-span-6 relative h-[340px] sm:h-[65vh] sm:min-h-[440px] max-h-[600px] flex items-center justify-center lg:justify-end perspective-1200">
              {filteredSkills.map((skill, idx) => {
                const offset = idx - activeIndex;
                const isActive = offset === 0;
                const translateY = offset * 88;
                const translateZ = -Math.abs(offset) * 95;
                const scale = isActive
                  ? 1
                  : Math.max(0.78, 1 - Math.abs(offset) * 0.08);
                const opacity =
                  Math.abs(offset) > 2
                    ? 0
                    : Math.max(1 - Math.abs(offset) * 0.32, 0);

                return (
                  <div
                    key={skill.name}
                    style={{
                      transform: `translate3d(0, ${translateY}px, ${translateZ}px) scale(${scale})`,
                      opacity,
                      zIndex: filteredSkills.length - Math.abs(offset),
                    }}
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % filteredSkills.length)
                    }
                    className={`cursor-pointer absolute w-[290px] sm:w-[420px] rounded-2xl border p-6 sm:p-12 backdrop-blur-md transition-all duration-500 ease-out flex flex-col items-center text-center ${
                      isActive
                        ? "border-red-500 bg-black/30 shadow-[0_0_45px_rgba(220,38,38,0.32)]"
                        : "border-white/15 bg-black/15"
                    }`}
                  >
                    <div className="flex h-28 w-28 items-center justify-center rounded-2xl border border-white/15 bg-black/45 p-5">
                      <img
                        src={skill.logo}
                        alt={skill.name}
                        className="h-16 w-16 object-contain"
                      />
                    </div>
                    <span className="mt-5 rounded-full border border-white/15 bg-black/45 px-5 py-1.5 font-mono-tech text-xs font-bold tracking-widest text-[#F5F5F7]">
                      {skill.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
    </section>
  );
};
