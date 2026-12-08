import React, { useState, useEffect } from "react";
import { personalInfo } from "../../data/mock";
import { ArrowDown, MapPin, Briefcase, Download } from "lucide-react";
import { useTypewriter } from "../../hooks/useTypewriter";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

// Role phrases cycled by the typewriter. Short and similar in width on purpose: the
// typed text owns a whole row of its own, so no neighbouring copy can reflow when
// characters are added or removed.
const ROLE_PHRASES = [
  "Software Developer",
  "Backend Engineer",
  "Full-Stack Developer",
  "Systems Thinker",
];

const Hero = () => {
  const [mounted, setMounted] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  const scrollToAbout = () => {
    const el = document.querySelector("#about");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // Reduced motion: skip the entrance transition entirely and land on the final state.
  const fade = (delay) => {
    if (reducedMotion) return { opacity: 1, transform: "none" };
    return {
      opacity: mounted ? 1 : 0,
      transform: mounted ? "translateY(0px)" : "translateY(20px)",
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
    };
  };

  const typedRole = useTypewriter({
    phrases: ROLE_PHRASES,
    typeSpeed: 65,
    deleteSpeed: 30,
    pauseAfter: 2200,
    pauseBefore: 400,
    enabled: !reducedMotion,
  });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-brand-bg overflow-hidden"
    >
      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "linear-gradient(rgb(var(--brand-fg)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--brand-fg)) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Decorative blobs. `pointer-events-none` keeps them out of hit-testing and the
          section's `overflow-hidden` stops them widening the page on small screens. */}
      <div className="absolute top-20 right-20 w-[400px] h-[400px] bg-brand-hover/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-[300px] h-[300px] bg-brand-accent/[0.08] rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-primary/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-[87.5rem] mx-auto px-6 sm:px-10 py-28 md:py-32">
        <div className="flex flex-col gap-6 md:gap-7">
          {/* Status badge */}
          <div style={fade(100)} className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              {/* Decorative ping: suppressed for reduced-motion users; the solid dot
                  still carries the "available" meaning. */}
              {!reducedMotion && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75" />
              )}
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-primary" />
            </span>
            <span className="font-mono text-brand-muted text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em]">
              Available for opportunities
            </span>
          </div>

          {/* One h1 for the whole name. This was two sibling h1 elements, which split
              the document outline into two roots. */}
          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(2.75rem, 7vw, 7rem)",
              ...fade(220),
            }}
            className="text-brand-accent font-black uppercase leading-[0.88] tracking-[-0.02em]"
          >
            <span className="block">{personalInfo.firstName}</span>
            <span
              className="block mt-1"
              style={{
                WebkitTextStroke: "2px rgb(var(--brand-fg))",
                color: "transparent",
              }}
            >
              {personalInfo.lastName}
            </span>
          </h1>

          {/* Role line — the typewriter owns this row and sits in a min-height slot,
              so cycling characters cannot reflow anything else on the page. */}
          <div style={fade(420)} className="flex items-baseline gap-2">
            <Briefcase
              size={17}
              className="text-brand-accent shrink-0 translate-y-[2px]"
            />
            <span
              className="text-brand-fg text-base sm:text-lg font-medium min-h-[1.6em] flex items-baseline"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {typedRole}
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block w-[2px] h-[1.05em] bg-brand-accent translate-y-[0.12em]"
                style={
                  reducedMotion
                    ? undefined
                    : { animation: "blink 1s step-end infinite" }
                }
              />
            </span>
          </div>

          {/* Location */}
          <div style={fade(500)} className="flex items-center gap-2">
            <MapPin size={15} className="text-brand-muted shrink-0" />
            <span className="font-mono text-brand-muted text-[11px] uppercase tracking-[0.14em]">
              {personalInfo.location}
            </span>
          </div>

          {/* Tagline — static text. The animated string no longer lives inside this
              sentence, which is what used to make the whole paragraph jump. */}
          <p
            style={{ fontFamily: "'Inter', sans-serif", ...fade(600) }}
            className="text-brand-muted text-base sm:text-lg max-w-2xl leading-relaxed"
          >
            Expertise in <span className="text-brand-fg">ASP.NET Core</span>,{" "}
            <span className="text-brand-fg">Microservices</span>,{" "}
            <span className="text-brand-fg">React</span> &{" "}
            <span className="text-brand-fg">Cloud-Native Design</span>.
          </p>

          {/* CTA Buttons */}
          <div
            style={fade(720)}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-1"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#projects")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center justify-center bg-brand-primary text-brand-bg font-semibold text-sm px-7 py-3.5 rounded-none hover:bg-brand-hover active:scale-[0.98] transition-all duration-300 uppercase tracking-tight"
              style={{
                fontFamily: "'Inter', sans-serif",
                letterSpacing: "-0.04em",
              }}
            >
              View Projects
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center justify-center bg-transparent text-brand-accent font-semibold text-sm px-7 py-3.5 rounded-none border border-brand-hover hover:bg-brand-primary hover:text-brand-bg active:scale-[0.98] transition-all duration-300 uppercase tracking-tight"
              style={{
                fontFamily: "'Inter', sans-serif",
                letterSpacing: "-0.04em",
              }}
            >
              Get In Touch
            </a>

            {/* ── Resume Download ── */}
            {/* Place your resume PDF at: public/Premal_Kadam_Resume.pdf */}
            <a
              href="/Premal_Kadam_Resume.pdf"
              download="Premal_Kadam_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 bg-transparent text-brand-muted font-semibold text-sm px-7 py-3.5 rounded-none border border-brand-border/60 hover:border-brand-accent hover:text-brand-accent hover:bg-brand-accent/5 active:scale-[0.98] transition-all duration-300 uppercase tracking-tight group"
              style={{
                fontFamily: "'Inter', sans-serif",
                letterSpacing: "-0.04em",
              }}
            >
              <Download
                size={15}
                className="group-hover:translate-y-0.5 transition-transform duration-300"
              />
              Resume
            </a>
          </div>
        </div>

        {/* Scroll indicator — a bounded drift instead of the endless bounce. */}
        <button
          onClick={scrollToAbout}
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 text-brand-muted hover:text-brand-accent transition-colors duration-300 ${
            reducedMotion ? "" : "animate-[drift_2.4s_ease-in-out_infinite]"
          }`}
          aria-label="Scroll to about section"
        >
          <ArrowDown size={22} />
        </button>
      </div>
    </section>
  );
};

export default Hero;
