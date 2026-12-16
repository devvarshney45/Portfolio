import { ArrowUp, Code2, Github, Linkedin, Mail, Phone } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Preloader } from "@/components/Preloader";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Achievements } from "@/components/Achievements";
import { Contact } from "@/components/Contact";

const Index = () => {
  return (
    <div className="relative min-h-screen text-[#F5F5F7]">
      <Preloader />
      <Navigation />
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <footer className="relative z-10 border-t border-red-500/30 bg-black/25 backdrop-blur-md pt-14 pb-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 pb-8 border-b border-white/10 text-center md:text-left">
            {/* Left: Brand & Bio */}
            <div className="md:col-span-5 space-y-3 flex flex-col items-center md:items-start">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500 shadow-[0_0_12px_#ef4444]" />
                <span className="font-display text-lg font-bold text-[#F5F5F7]">
                  Dev Varshney
                </span>
              </div>
              <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-[#A8AEBC]">
                Backend-Focused Full Stack AI Developer crafting scalable
                microservices, AI agents &amp; production web/mobile systems.
              </p>
              <p className="inline-flex items-center gap-2 font-mono-tech text-xs text-emerald-400 pt-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Open to opportunities
              </p>
            </div>

            {/* Center: Navigation */}
            <div className="md:col-span-3 space-y-3">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#A8AEBC]">
                NAVIGATION
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-2 gap-2.5 font-mono-tech text-xs text-[#D1D5DB]">
                <a href="#about" className="hover:text-red-400 transition-colors">
                  About
                </a>
                <a href="#experience" className="hover:text-red-400 transition-colors">
                  Experience
                </a>
                <a href="#projects" className="hover:text-red-400 transition-colors">
                  Projects
                </a>
                <a href="#skills" className="hover:text-red-400 transition-colors">
                  Skills
                </a>
                <a href="#achievements" className="hover:text-red-400 transition-colors">
                  Achievements
                </a>
                <a href="#contact" className="hover:text-red-400 transition-colors">
                  Contact
                </a>
              </div>
            </div>

            {/* Right: Connect */}
            <div className="md:col-span-4 space-y-3 flex flex-col items-center md:items-start">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#A8AEBC]">
                CONNECT
              </p>
              <div className="space-y-2 font-mono-tech text-xs text-[#D1D5DB] flex flex-col items-center md:items-start">
                <a
                  href="mailto:varshneydev365@gmail.com"
                  className="flex items-center gap-2 hover:text-red-400 transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-red-400" />
                  <span>varshneydev365@gmail.com</span>
                </a>
                <p className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-red-400" />
                  <span>+91-63970 03690</span>
                </p>
              </div>
              <div className="flex items-center gap-2.5 pt-2">
                <a
                  href="https://github.com/devvarshney45"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-black/40 text-[#D1D5DB] hover:border-red-500 hover:text-red-400 transition-colors"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href="https://linkedin.com/in/dev-varshney-837390325"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-black/40 text-[#D1D5DB] hover:border-red-500 hover:text-red-400 transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href="https://leetcode.com/u/devvarshney1/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LeetCode"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-black/40 text-[#D1D5DB] hover:border-red-500 hover:text-red-400 transition-colors"
                >
                  <Code2 className="h-4 w-4" />
                </a>
                <a
                  href="mailto:varshneydev365@gmail.com"
                  aria-label="Email"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-black/40 text-[#D1D5DB] hover:border-red-500 hover:text-red-400 transition-colors"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex items-center justify-between gap-4">
            <p className="font-mono-tech text-xs text-[#A8AEBC]">
              © {new Date().getFullYear()} Dev Varshney — Engineered for Scale.
            </p>
            <a
              href="#hero"
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform hover:scale-110"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
