import { useEffect, useState } from "react";
import { Award, Code2, ExternalLink, GitBranch, RefreshCw } from "lucide-react";

const highlights = [
  { metric: "IIT Delhi Finalist", label: "Devcation Delhi 2026" },
  { metric: "99.5% AWS Uptime", label: "EC2 & PM2 Production" },
  { metric: "8.5 CGPA", label: "B.Tech CSE @ AKGEC" },
  { metric: "248+ LeetCode", label: "DSA & Problem Solving" },
];

const frameOnePhotos = [
  { src: "/h.jpg", caption: "IIT Delhi Devcation 2026 — Finalist Demo" },
  { src: "/k.jpeg", caption: "GraphGuardians — Architecture Pitch" },
];

const frameTwoPhotos = [
  { src: "/k.jpeg", caption: "Team Collaboration — Hackathon Sprint" },
  { src: "/h.jpg", caption: "On-Stage Engineering Showcase" },
];

const githubNavLinks = [
  { label: "Code", href: "https://github.com/devvarshney45/devvarshney45" },
  { label: "Issues", href: "https://github.com/devvarshney45/devvarshney45/issues" },
  { label: "Pull requests", href: "https://github.com/devvarshney45/devvarshney45/pulls" },
  { label: "Actions", href: "https://github.com/devvarshney45/devvarshney45/actions" },
  { label: "Projects", href: "https://github.com/devvarshney45/devvarshney45/projects" },
];

const heatmapLevels = [
  "bg-white/5",
  "bg-emerald-950/80",
  "bg-emerald-700/80",
  "bg-emerald-500/85",
  "bg-emerald-400",
];

export const Achievements = () => {
  const [swapOne, setSwapOne] = useState(0);
  const [swapTwo, setSwapTwo] = useState(0);
  const [lcStats, setLcStats] = useState({
    totalSolved: 248,
    easySolved: 88,
    mediumSolved: 142,
    hardSolved: 18,
  });

  useEffect(() => {
    fetch("https://leetcode-stats-api.herokuapp.com/devvarshney1")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.totalSolved === "number") {
          setLcStats({
            totalSolved: data.totalSolved,
            easySolved: data.easySolved ?? 88,
            mediumSolved: data.mediumSolved ?? 142,
            hardSolved: data.hardSolved ?? 18,
          });
        }
      })
      .catch(() => {
        // Keep fallback stats if offline/rate-limited
      });
  }, []);

  const photoOne = frameOnePhotos[swapOne % frameOnePhotos.length];
  const photoTwo = frameTwoPhotos[swapTwo % frameTwoPhotos.length];

  return (
    <section
      id="achievements"
      className="relative z-20 border-t-2 border-red-500/60 bg-transparent pt-12 pb-20 sm:pt-14 sm:pb-24"
    >
      <div className="w-full px-4 sm:px-8 mb-12">
        <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-red-500">
          05 // COMPETITIVE PROGRAMMING &amp; GITHUB
        </p>
        <h2 className="mt-3 font-display text-4xl font-black uppercase tracking-tight text-[#F5F5F7] sm:text-5xl">
          LEETCODE <span className="text-red-500">&amp; GITHUB</span>
        </h2>
      </div>

      <div className="w-full px-4 sm:px-8">

        {/* Left: LeetCode Card | Right: GitHub Contributions & Repo Nav */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24 perspective-1200">
          {/* LEFT: LeetCode Card */}
          <div className="card-3d-tilt w-full max-w-xl lg:justify-self-start rounded-2xl border border-red-500/30 bg-black/15 p-6 backdrop-blur-sm shadow-[0_24px_50px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <a
                href="https://leetcode.com/u/devvarshney1/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 font-mono-tech text-sm font-bold text-[#F5F5F7] hover:text-amber-400"
              >
                <Code2 className="h-4 w-4 text-amber-400" />
                <span>devvarshney1</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#A8AEBC]" />
              </a>
              <span className="font-mono-tech text-xs text-[#A8AEBC]">
                #686640
              </span>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row items-center gap-6">
              {/* Circular Ring */}
              <div className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full border-4 border-white/10">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border-4 border-amber-400 border-b-transparent border-l-transparent rotate-45"
                />
                <span className="font-display text-3xl font-black text-[#F5F5F7]">
                  {lcStats.totalSolved}
                </span>
              </div>

              {/* Easy / Medium / Hard Bars */}
              <div className="w-full space-y-3 font-mono-tech text-xs">
                <div>
                  <div className="flex justify-between text-[#D1D5DB] mb-1">
                    <span>Easy</span>
                    <span>{lcStats.easySolved} / 980</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-[12%] rounded-full bg-emerald-400" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[#D1D5DB] mb-1">
                    <span>Medium</span>
                    <span>{lcStats.mediumSolved} / 2162</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-[10%] rounded-full bg-amber-400" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[#D1D5DB] mb-1">
                    <span>Hard</span>
                    <span>{lcStats.hardSolved} / 1001</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-[5%] rounded-full bg-red-500" />
                  </div>
                </div>
              </div>
            </div>

            {/* 52-Week Heatmap */}
            <div className="mt-6 pt-4 border-t border-white/10">
              <p className="font-mono-tech text-[11px] text-[#A8AEBC] mb-2.5">
                Heatmap (Last 52 Weeks)
              </p>
              <div
                className="grid gap-1"
                style={{ gridTemplateColumns: "repeat(26, minmax(0, 1fr))" }}
              >
                {Array.from({ length: 130 }).map((_, i) => {
                  const lvl = heatmapLevels[(i * 7 + 3) % heatmapLevels.length];
                  return (
                    <span
                      key={i}
                      className={`aspect-square w-full rounded-[2px] ${lvl}`}
                    />
                  );
                })}
              </div>
              <div className="mt-4 flex flex-wrap gap-2 font-mono-tech text-[11px]">
                <a
                  href="https://codeforces.com/profile/varshneydev365"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md border border-white/10 bg-black/50 px-2.5 py-1 text-sky-400 hover:border-sky-400"
                >
                  Codeforces: varshneydev365
                </a>
                <a
                  href="https://www.codechef.com/users/dev045"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md border border-white/10 bg-black/50 px-2.5 py-1 text-amber-300 hover:border-amber-300"
                >
                  CodeChef: dev045
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: GitHub Daily Activity & Repo Navigation */}
          <div className="card-3d-tilt w-full max-w-xl lg:justify-self-end rounded-2xl border border-red-500/30 bg-black/15 p-6 backdrop-blur-sm shadow-[0_24px_50px_rgba(0,0,0,0.45)] flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <a
                  href="https://github.com/devvarshney45"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 font-mono-tech text-sm font-bold text-[#F5F5F7] hover:text-emerald-400"
                >
                  <GitBranch className="h-4 w-4 text-emerald-400" />
                  <span>1,773 contributions in 2026</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#A8AEBC]" />
                </a>
                <span className="rounded-md bg-emerald-500/15 border border-emerald-500/40 px-2.5 py-0.5 font-mono-tech text-[11px] text-emerald-400">
                  @devvarshney45
                </span>
              </div>

              {/* Green Daily Activity Grid */}
              <div className="mt-5">
                <div
                  className="grid gap-1"
                  style={{ gridTemplateColumns: "repeat(26, minmax(0, 1fr))" }}
                >
                  {Array.from({ length: 130 }).map((_, i) => {
                    const lvl =
                      heatmapLevels[(i * 11 + 2) % heatmapLevels.length];
                    return (
                      <span
                        key={i}
                        className={`aspect-square w-full rounded-[2px] ${lvl}`}
                      />
                    );
                  })}
                </div>
                <div className="mt-2 flex items-center justify-between font-mono-tech text-[10px] text-[#A8AEBC]">
                  <span>Jan – Dec 2026</span>
                  <span className="flex items-center gap-1">
                    Less
                    {heatmapLevels.map((c, idx) => (
                      <span
                        key={idx}
                        className={`inline-block h-2.5 w-2.5 rounded-[2px] ${c}`}
                      />
                    ))}
                    More
                  </span>
                </div>
              </div>

              {/* Contribution Activity */}
              <div className="mt-5 space-y-2 border-t border-white/10 pt-4 font-mono-tech text-xs text-[#D1D5DB]">
                <p>✦ Created 61 commits in 16 repositories</p>
                <p>✦ Created 7 repositories</p>
              </div>
            </div>

            {/* Repository Navigation */}
            <div className="mt-5 pt-4 border-t border-white/10">
              <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[#A8AEBC] mb-2.5">
                Repository Navigation
              </p>
              <div className="flex flex-wrap gap-2">
                {githubNavLinks.map((nav) => (
                  <a
                    key={nav.label}
                    href={nav.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-white/15 bg-black/50 px-3 py-1.5 font-mono-tech text-[11px] text-[#F5F5F7] transition-colors hover:border-emerald-400 hover:text-emerald-400"
                  >
                    {nav.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* My Achievement: IIT Delhi Hackathon Finalist Showcase */}
      <div className="mt-16 w-full px-4 sm:px-8">
        <div className="h-[2px] w-full bg-gradient-to-r from-red-500 via-red-500/80 to-transparent shadow-[0_0_12px_rgba(239,68,68,0.8)] mb-6" />
        <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-red-500">
          06 // MY ACHIEVEMENT
        </p>
        <h3 className="mt-3 font-display text-4xl sm:text-5xl font-black uppercase tracking-tight text-[#F5F5F7]">
          MY <span className="text-red-500">ACHIEVEMENT</span>
        </h3>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mt-8 card-3d-tilt rounded-2xl border border-red-500/30 bg-black/15 p-6 sm:p-8 backdrop-blur-sm shadow-[0_24px_50px_rgba(0,0,0,0.45)]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              {/* Left: Hackathon Photo */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-red-500/30 bg-black/80 shadow-[0_20px_40px_rgba(0,0,0,0.85)]">
                  <img
                    src="/hackathonphoto.jpeg"
                    alt="Finalist at IIT Delhi — Devcation Delhi 2026"
                    className="h-72 sm:h-80 w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>

              {/* Right: Story + Team + Certificate Button */}
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-block rounded-full border border-white/40 bg-white/15 px-3.5 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-white">
                  Devcation Delhi 2026 · GDG IIT Delhi &amp; IGDTUW
                </span>

                <p className="text-sm sm:text-base leading-relaxed text-[#E5E7EB]">
                  From starting with no clear direction → to leading a 4-member
                  team → to becoming a{" "}
                  <span className="font-semibold text-white">
                    Finalist at IIT Delhi
                  </span>{" "}
                  among thousands of participants nationwide. Built{" "}
                  <span className="font-semibold text-red-400">
                    GraphGuardians
                  </span>{" "}
                  through late nights, failed iterations, and real execution
                  under pressure.
                </p>

                <p className="font-mono-tech text-xs text-[#A8AEBC]">
                  Team: Swastika Singh · Priyank Singh · Ritika Katta
                </p>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href="/certificate.png"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-2.5 font-mono-tech text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(220,38,38,0.45)] transition-transform hover:scale-105"
                  >
                    <Award className="h-4 w-4" />
                    <span>View Certificate</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
    </section>
  );
};
