import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download } from "lucide-react";

interface ProjectItem {
  caseId: string;
  domain: string;
  title: string;
  subtitle: string;
  image: string;
  secondaryImage?: string;
  extraImages?: string[];
  bullets: string[];
  tags: string[];
  link?: string;
  liveUrl?: string;
  playStoreUrl?: string;
}

const projects: ProjectItem[] = [
  {
    caseId: "CASE 01",
    domain: "FULLSTACK",
    title: "Samadhan Setu",
    subtitle: "AI Governance & Issue Resolution (Govt. of Jharkhand)",
    image: "/samadhan-2.jpg",
    secondaryImage: "/samadhan-1.jpg",
    bullets: [
      "AI lead-assignment engine (Haversine geolocation) + FastAPI microservice with HuggingFace & FAISS vector search.",
      "Groq LLM structured JSON, 11+ Indian languages translation, Node.js + Redis caching, JWT/OTP/RBAC.",
    ],
    tags: ["#FASTAPI", "#FAISS", "#GROQ_LLM", "#NODEJS", "#REDIS"],
    link: "https://github.com/devvarshney45",
    liveUrl: "https://sih-26-lyart.vercel.app",
  },
  {
    caseId: "CASE 02",
    domain: "FULLSTACK",
    title: "Freejobwala (V4-Jobs)",
    subtitle: "Full-Stack Job Portal & Recruitment CRM (Real-Time Users)",
    image: "/freejobwala-2.jpg",
    secondaryImage: "/freejobwala-1.jpg",
    bullets: [
      "3 dedicated portals (Candidate, Employer, Admin) with real-time Socket.IO chat, BullMQ workers & Redis adapter.",
      "Smart English/Hinglish NLP assistant, automated job-candidate matching, Razorpay billing & Cloudflare R2.",
    ],
    tags: ["#REACT_19", "#EXPRESS_5", "#MONGODB", "#REDIS", "#SOCKET_IO"],
    link: "https://github.com/devvarshney45",
    liveUrl: "https://v4-jobs.vercel.app/",
  },
  {
    caseId: "CASE 03",
    domain: "FULL STACK // 12K–15K DAILY",
    title: "AstroMadhupriya",
    subtitle: "12K–15K Daily Visitors · Microservices (API Gateway + Kafka) · Hostinger",
    image: "/astro-2.jpg",
    secondaryImage: "/astro-1.jpg",
    bullets: [
      "Architected frontend & microservices backend (API Gateway + Apache Kafka + Upstash Redis) serving 12K–15K+ daily visitors on Hostinger.",
      "Live Razorpay INR/USD checkout, 20+ Headless CMS admin modules, Gemini AI chatbot & PWA Web Push.",
    ],
    tags: ["#MICROSERVICES", "#API_GATEWAY", "#KAFKA", "#REDIS", "#RAZORPAY"],
    link: "https://github.com/devvarshney45/astromadhupriya",
    liveUrl: "https://www.astromadhupriya.com/",
  },
  {
    caseId: "CASE 04",
    domain: "FLUTTER // APP",
    title: "FGLA (Legal Tech App)",
    subtitle: "Flutter + Spring Boot · 20–30K Expected Users · Play Store",
    image: "/fgla-1.jpg",
    secondaryImage: "/fgla-2.jpg",
    extraImages: ["/fgla-3.jpg", "/fgla-4.jpg"],
    bullets: [
      "3 role-based portals (Public, Advocate, Admin) serving 789+ verified lawyers with eCourts DOM case scraper & WebSocket forum.",
      "Spring Boot backend + Upstash Redis + JWT + Brevo email automation engineered for 20–30K users.",
    ],
    tags: ["#FLUTTER", "#SPRING_BOOT", "#REDIS", "#WEBSOCKETS", "#PLAY_STORE"],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.fgla.app",
  },
  {
    caseId: "CASE 05",
    domain: "iOS // APP",
    title: "TRACKIOS",
    subtitle: "SwiftUI + Spring Boot · Real-Time AKGEC College Students",
    image: "/trackios-1.jpg",
    secondaryImage: "/trackios-2.jpg",
    bullets: [
      "Native SwiftUI (iOS 16+) attendance dashboard, subject-wise breakdown, friend comparison & smart bunk predictor.",
      "Spring Boot backend with real-time ERP session sync used by AKGEC iOS college students.",
    ],
    tags: ["#SWIFT", "#SWIFTUI", "#SPRING_BOOT", "#IOS_16", "#REAL_TIME"],
    link: "https://github.com/devvarshney45",
  },
  {
    caseId: "CASE 06",
    domain: "AI AGENT",
    title: "DEV-AGENT (SentinelAI V2)",
    subtitle: "Autonomous AI Backend Security & API Testing Agent",
    image: "/devagent-1.jpg",
    secondaryImage: "/devagent-2.png",
    bullets: [
      "LangGraph ReAct agent + Groq (Llama-3.3-70B) + pgvector RAG auditing REST APIs for OWASP Top 10.",
      "Live SSE streaming console, BullMQ + Redis workers, Human-in-the-Loop gates & Next.js 16 dashboard.",
    ],
    tags: ["#LANGGRAPH", "#GROQ_LLAMA3", "#PGVECTOR_RAG", "#BULLMQ", "#SSE"],
    link: "https://github.com/devvarshney45",
    liveUrl: "https://dev-agent-seven.vercel.app/",
  },
];

export const Projects = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.min(Math.max(-rect.top / scrollable, 0), 0.9999);
      const idx = Math.floor(progress * projects.length);
      setActiveIndex(idx);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={containerRef}
      id="projects"
      className="relative h-[300vh] border-t border-red-500/20 bg-transparent"
    >
      {/* Sticky Viewport: locks while user swipes through all 6 cards */}
      <div className="sticky top-0 flex h-screen w-full flex-col justify-start pt-20 sm:pt-24 overflow-hidden px-4 sm:px-8">
        <div className="w-full">
          {/* Header + Progress Indicator */}
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-red-500">
                03 // DOMAIN-WISE PROJECTS
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#F5F5F7] sm:text-4xl">
                Swipe Through Case Studies
              </h2>
            </div>

            <div className="flex items-center gap-2">
              {projects.map((p, idx) => (
                <button
                  key={p.caseId}
                  type="button"
                  aria-label={`Jump to ${p.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${idx === activeIndex
                      ? "w-8 bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.8)]"
                      : idx < activeIndex
                        ? "w-2 bg-red-500/50 hover:bg-red-400"
                        : "w-2 bg-white/25 hover:bg-white/60"
                    }`}
                />
              ))}
              <span className="ml-2 font-mono-tech text-xs text-red-400">
                0{activeIndex + 1} / 0{projects.length}
              </span>
            </div>
          </div>

          {/* 3D Stacked / Swiping Architectural Card Deck */}
          <div className="relative h-[74vh] min-h-[560px] sm:min-h-[480px] max-h-[680px] w-full perspective-1200">
            {projects.map((project, idx) => {
              const offset = idx - activeIndex;
              const isActive = offset === 0;
              const isPast = offset < 0;
              const imageRight = idx % 2 === 1;

              const translateY = isPast ? -110 : offset * 14;
              const translateZ = isPast ? -200 : -Math.abs(offset) * 80;
              const rotateX = isPast ? 14 : -offset * 4;
              const opacity = isPast ? 0 : Math.max(1 - offset * 0.28, 0);

              return (
                <article
                  key={project.caseId}
                  style={{
                    transform: `translate3d(0, ${translateY}%, ${translateZ}px) rotateX(${rotateX}deg)`,
                    opacity,
                    zIndex: projects.length - idx,
                    pointerEvents: isActive ? "auto" : "none",
                  }}
                  className="card-3d-tilt absolute inset-0 rounded-2xl border border-red-500/35 bg-black/15 p-2 backdrop-blur-sm shadow-[0_30px_70px_rgba(0,0,0,0.45)] transition-all duration-500 ease-out hover:border-red-500/75"
                >
                  {/* Inner Architectural Double Border */}
                  <div className="flex h-full flex-col justify-between overflow-y-auto lg:overflow-hidden rounded-xl border border-white/10 bg-black/15 p-4 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[11px] font-semibold tracking-[0.2em] text-red-400">
                        {project.caseId} // {project.domain}
                      </span>
                      <span className="font-mono-tech text-[11px] text-[#A8AEBC]">
                        SCROLL TO SWIPE ↓
                      </span>
                    </div>

                    <div className="my-auto grid grid-cols-1 gap-8 lg:gap-14 lg:grid-cols-12 lg:items-center">
                      {/* Left: Project Photos (4-up for Mobile App, 2-up for Web) */}
                      {project.extraImages ? (
                        <div className="lg:col-span-5 grid grid-cols-4 gap-2 items-center">
                          {[
                            project.image,
                            project.secondaryImage ?? project.image,
                            ...project.extraImages,
                          ].map((imgSrc, i) => (
                            <div
                              key={i}
                              className="relative w-fit mx-auto overflow-hidden rounded-xl bg-transparent shadow-[0_16px_32px_rgba(0,0,0,0.8)]"
                            >
                              <img
                                src={imgSrc}
                                alt={`${project.title} ${i + 1}`}
                                className="h-28 sm:h-52 w-auto object-contain rounded-xl"
                              />
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="lg:col-span-5 grid grid-cols-2 gap-3 items-center">
                          <div
                            className={`relative overflow-hidden rounded-xl flex items-center justify-center ${project.domain.includes("APP")
                                ? "w-fit mx-auto bg-transparent shadow-[0_20px_40px_rgba(0,0,0,0.85)]"
                                : "w-full border border-red-500/30 bg-black/80 shadow-[0_20px_40px_rgba(0,0,0,0.85)]"
                              }`}
                          >
                            <img
                              src={project.image}
                              alt={project.title}
                              className={
                                project.domain.includes("APP")
                                  ? "h-40 sm:h-64 lg:h-72 w-auto object-contain rounded-xl"
                                  : "h-28 sm:h-44 lg:h-56 w-full object-cover opacity-90"
                              }
                            />
                          </div>
                          <div
                            className={`relative overflow-hidden rounded-xl flex items-center justify-center ${project.domain.includes("APP")
                                ? "w-fit mx-auto bg-transparent shadow-[0_20px_40px_rgba(0,0,0,0.85)]"
                                : "w-full border border-red-500/20 bg-black/80 shadow-[0_20px_40px_rgba(0,0,0,0.85)]"
                              }`}
                          >
                            <img
                              src={project.secondaryImage ?? project.image}
                              alt={`${project.title} preview 2`}
                              className={
                                project.domain.includes("APP")
                                  ? "h-40 sm:h-64 lg:h-72 w-auto object-contain rounded-xl"
                                  : "h-28 sm:h-44 lg:h-56 w-full object-cover opacity-85"
                              }
                            />
                          </div>
                        </div>
                      )}

                      {/* Right: Content */}
                      <div className="lg:col-span-6 lg:col-start-7 space-y-3">
                        <div>
                          <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F5F5F7]">
                            {project.title}
                          </h3>
                          <p className="mt-1.5 font-display text-sm sm:text-base font-bold text-amber-300 drop-shadow-[0_2px_10px_rgba(251,191,36,0.35)]">
                            {project.subtitle}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono-tech text-[11px] tracking-wider text-[#A8AEBC]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <ul className="space-y-1.5 text-sm text-[#D1D5DB]">
                          {project.bullets.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2">
                              <span className="text-red-500 leading-5">✦</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="pt-2 flex flex-wrap gap-3">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2 font-mono-tech text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(220,38,38,0.45)] transition-transform hover:scale-105"
                            >
                              <span>LIVE DEMO</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}

                          {project.playStoreUrl && (
                            <a
                              href={project.playStoreUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2 font-mono-tech text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(220,38,38,0.45)] transition-transform hover:scale-105"
                            >
                              <Download className="h-3.5 w-3.5" />
                              <span>Play Store Live</span>
                            </a>
                          )}

                          {project.link && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-2 rounded-full border border-red-500/60 px-5 py-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-red-400 transition-colors hover:bg-red-600 hover:text-white"
                            >
                              <span>DEEP DIVE</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
