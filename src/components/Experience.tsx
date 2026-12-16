import { useEffect, useRef, useState } from "react";
import { Briefcase, Database, Globe, ShieldCheck, Smartphone } from "lucide-react";

const roles = [
  {
    step: "01",
    role: "Backend Developer",
    org: "Team Conatus – College Technical Society · AKGEC",
    period: "Nov 2025 – Present",
    icon: Database,
    logo: "/logos/conatus.webp",
    summary:
      "Built backend for society & student registration portal on AWS EC2 with Redis caching. Secured APIs with OTP verification, Google reCAPTCHA, Cloudflare, and rate limiting.",
    tech: ["Node.js", "AWS EC2", "Redis", "Rate Limiting"],
  },
  {
    step: "02",
    role: "Full Stack Engineer Intern",
    org: "Swayamfin Financial Services · Remote, Delhi",
    period: "Apr 2026 – Jul 2026",
    icon: ShieldCheck,
    logo: "/logos/swayamfin.jpg",
    summary:
      "Built production fintech LSP platform end-to-end (React.js, Admin CRM, Agent Portal, Spring Boot) compliant with RBI Fair Practice Code & DPDP Act. Designed 20+ REST APIs and automated lead-routing engine.",
    tech: ["Spring Boot", "React.js", "PostgreSQL", "AWS EC2", "RBAC"],
  },
  {
    step: "03",
    role: "SDE Intern",
    org: "Prudentia Capital · Remote",
    period: "Jul 2026 – Aug 2026",
    icon: Database,
    summary:
      "Built Next.js frontend and microservices backend behind an API Gateway and load balancer. Integrated Redis caching and Apache Kafka for event-driven async communication.",
    tech: ["Next.js", "Microservices", "Redis", "Apache Kafka"],
  },
  {
    step: "04",
    role: "Full Stack Engineer Intern",
    org: "NavRasa IT Solutions · Remote",
    period: "Aug 2026 – Present",
    icon: Briefcase,
    logo: "/logos/navrasa.jpg",
    summary:
      "Developed Next.js frontend and core Spring Boot backend of a real-time client software platform used by thousands of users. Integrated Razorpay payments and deployed on AWS EC2.",
    tech: ["Next.js", "Spring Boot", "AWS EC2", "Razorpay"],
  },
  {
    step: "05",
    role: "App & Backend Developer",
    org: "First Generation Lawyers Association (FGLA)",
    period: "Oct 2026 – Nov 2026",
    icon: Smartphone,
    logo: "/logos/fgla.jpg",
    summary:
      "Built the mobile application and backend architecture end-to-end and deployed it live on Google Play Store for real-time users.",
    tech: ["Android", "Play Store", "Backend API", "Real-Time Users"],
  },
  {
    step: "06",
    role: "Freelance Full Stack Developer",
    org: "AstroMadhupriya · Remote",
    period: "2026",
    icon: Globe,
    summary:
      "Delivered AstroMadhupriya (astromadhupriya.com) handling daily traffic of 12–15k users with Razorpay payments, booking, blog CMS, and admin portal.",
    tech: ["Node.js", "React.js", "Express.js", "MongoDB", "Razorpay"],
  },
];

export const Experience = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const total = rect.height + viewH * 0.25;
      const current = viewH * 0.7 - rect.top;
      const p = Math.min(Math.max(current / total, 0), 1);
      setProgress(p);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const pathLength = 1400;
  const dashOffset = pathLength * (1 - progress);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="border-t border-red-500/20 bg-transparent pt-10 pb-24 sm:pt-12 sm:pb-32"
    >
      <div className="w-full px-4 sm:px-8">
        {/* Intro Header with Glowing Line — fades out as tree starts */}
        <div
          className={`mb-16 transition-all duration-700 ease-out ${progress > 0.14
              ? "opacity-0 -translate-y-6 pointer-events-none"
              : "opacity-100 translate-y-0"
            }`}
        >
          <div className="h-px w-full bg-gradient-to-r from-red-500 via-red-500/40 to-transparent mb-6" />
          <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-red-500">
            02 // CAREER TRAJECTORY &amp; EXPERIENCE
          </p>
          <h2 className="mt-2 font-display text-4xl font-black uppercase tracking-tight text-[#F5F5F7] sm:text-5xl">
            CAREER TRAJECTORY
            <span className="text-red-500"> &amp; EXPERIENCE</span>
          </h2>
        </div>

        <div className="relative perspective-1200">
          {/* Flowing S-Curve SVG Spine (Desktop) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 200 1200"
            preserveAspectRatio="none"
            className="pointer-events-none hidden md:block absolute left-1/2 top-0 h-full w-40 -translate-x-1/2"
          >
            <path
              d="M 100 0 C 160 120, 40 240, 100 360 C 160 480, 40 600, 100 720 C 160 840, 40 960, 100 1080 L 100 1200"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="2"
            />
            <path
              d="M 100 0 C 160 120, 40 240, 100 360 C 160 480, 40 600, 100 720 C 160 840, 40 960, 100 1080 L 100 1200"
              fill="none"
              stroke="#ef4444"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={pathLength}
              strokeDashoffset={dashOffset}
              style={{
                filter: "drop-shadow(0 0 12px rgba(239, 68, 68, 0.95))",
                transition: "stroke-dashoffset 0.45s ease-out",
              }}
            />
          </svg>

          {/* Mobile Left Spine */}
          <div
            aria-hidden="true"
            style={{ transform: `scaleY(${progress})` }}
            className="md:hidden origin-top absolute left-4 top-0 bottom-0 w-[3px] bg-gradient-to-b from-red-500 via-red-500 to-red-600/30 shadow-[0_0_12px_rgba(239,68,68,0.8)] transition-transform duration-500 ease-out"
          />

          <div className="space-y-16 md:space-y-24">
            {roles.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const threshold = idx / roles.length;
              const visible = progress >= threshold * 0.94;
              const Icon = item.icon;

              return (
                <div
                  key={item.step}
                  className="relative flex flex-col md:flex-row md:items-center"
                >
                  {/* 3D Crimson Node Marker */}
                  <div
                    className={`absolute left-4 top-6 -translate-x-1/2 md:left-1/2 md:top-1/2 md:-translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full border font-mono-tech text-xs font-bold transition-all duration-[1400ms] ease-out ${visible
                        ? "scale-100 border-red-500 bg-black/80 text-red-400 shadow-[0_0_24px_rgba(239,68,68,0.8)]"
                        : "scale-50 border-white/15 bg-black/50 text-white/25"
                      }`}
                  >
                    {item.step}
                  </div>

                  {/* Ultra-Transparent 3D Frosted Glass Card */}
                  <div
                    className={`pl-12 md:pl-0 md:w-1/2 ${isLeft ? "md:pr-16" : "md:ml-auto md:pl-16"
                      }`}
                  >
                    <div
                      style={{
                        transform: visible
                          ? "perspective(1200px) translateY(0) rotateX(0deg) scale(1)"
                          : "perspective(1200px) translateY(48px) rotateX(-16deg) scale(0.92)",
                      }}
                      className={`card-3d-tilt rounded-2xl border border-red-500/30 bg-black/15 p-7 sm:p-9 backdrop-blur-sm shadow-[0_24px_50px_rgba(0,0,0,0.45)] transition-all duration-[1400ms] ease-out hover:border-red-500/70 hover:bg-black/25 hover:shadow-[0_24px_50px_rgba(220,38,38,0.2)] ${visible ? "opacity-100" : "opacity-0"
                        }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-red-500/35 bg-black/70 text-red-400">
                          {item.logo ? (
                            <img
                              src={item.logo}
                              alt={item.org}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <Icon className="h-4 w-4" />
                          )}
                        </div>
                        <div>
                          <span className="block font-mono-tech text-xs font-semibold text-red-400">
                            {item.period}
                          </span>
                          <span className="block font-mono-tech text-[11px] text-[#A8AEBC]">
                            {item.org}
                          </span>
                        </div>
                      </div>
                      <h3 className="mt-4 font-display text-xl font-bold text-[#F5F5F7]">
                        {item.role}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#E5E7EB]">
                        {item.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-red-500/25 bg-black/40 px-2.5 py-1 font-mono-tech text-[11px] text-[#F5F5F7]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
