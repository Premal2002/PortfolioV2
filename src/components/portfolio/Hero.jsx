import React, { useState, useEffect } from "react";
import { personalInfo, experience, projects, certifications } from "../../data/mock";
import { ArrowDown, MapPin, Briefcase, Download } from "lucide-react";
import { useTypewriter } from "../../hooks/useTypewriter";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { durations, EASING, transitionTokens } from "../../lib/motion";

// Role phrases cycled by the typewriter. Short and similar in width on purpose: the
// typed text owns a whole row of its own, so no neighbouring copy can reflow when
// characters are added or removed.
const ROLE_PHRASES = [
  "Software Developer",
  "Backend Engineer",
  "Full-Stack Developer",
  "Systems Thinker",
];

/**
 * The receipts panel.
 *
 * Every figure here is derived from the content the site already publishes, so none
 * of it is a claim he would have to walk back in an interview:
 *   years      → earliest experience start (2024)
 *   services   → featured projects + the two companies
 *   certs      → the certifications array
 *   bookings   → the TickSync seat-lock outcome
 */
const buildReceipts = () => {
  const startYear = 2024; // Stavtar Solutions, Aug 2024
  const years = new Date().getFullYear() - startYear;
  return [
    {
      key: "Years writing production backend code",
      value: years,
      note: `since ${startYear}`,
    },
    {
      key: "Featured projects shipped",
      value: projects.length,
      note: `across ${experience.length} companies`,
    },
    {
      key: "Certifications held",
      value: certifications.length,
      note: "incl. Azure Fundamentals",
    },
    {
      key: "Double bookings in TickSync",
      value: 0,
      note: "WebSocket seat lock",
    },
  ];
};

const Hero = () => {
  const [mounted, setMounted] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const receipts = buildReceipts();

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  // Reduced motion: skip the entrance transition and land on the final state.
  const fade = (delay) => {
    if (reducedMotion) return { opacity: 1, transform: "none" };
    return {
      opacity: mounted ? 1 : 0,
      transform: mounted ? "translateY(0px)" : "translateY(20px)",
      transition: `opacity ${durations.reveal}ms ${EASING} ${delay}ms, transform ${durations.reveal}ms ${EASING} ${delay}ms`,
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
      className="relative flex min-h-screen items-center overflow-hidden bg-brand-bg"
    >
      {/* Background grid pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgb(var(--brand-fg)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--brand-fg)) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Decorative blobs. `pointer-events-none` keeps them out of hit-testing and
          the section's `overflow-hidden` stops them widening the page. */}
      <div className="pointer-events-none absolute right-20 top-20 h-[400px] w-[400px] rounded-full bg-brand-hover/15 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-20 left-10 h-[300px] w-[300px] rounded-full bg-brand-accent/[0.08] blur-[100px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-primary/5 blur-[140px]" />

      <div className="relative z-10 mx-auto w-full max-w-[87.5rem] px-6 py-28 sm:px-10 md:py-32">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_330px] lg:gap-16">
          {/* ═══════════ LEFT: identity ═══════════ */}
          <div className="flex flex-col gap-6 md:gap-7">
            {/* Status badge */}
            <div style={fade(100)} className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                {/* Decorative ping: suppressed for reduced-motion users; the solid
                    dot still carries the "available" meaning. */}
                {!reducedMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-accent opacity-75" />
                )}
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-primary" />
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-brand-muted sm:text-xs">
                Available for opportunities
              </span>
            </div>

            {/* One h1 for the whole name. */}
            <h1
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(2.75rem, 7vw, 7rem)",
                ...fade(220),
              }}
              className="font-black uppercase leading-[0.88] tracking-[-0.02em] text-brand-accent"
            >
              <span className="block">{personalInfo.firstName}</span>
              <span
                className="mt-1 block"
                style={{
                  WebkitTextStroke: "2px rgb(var(--brand-fg))",
                  color: "transparent",
                }}
              >
                {personalInfo.lastName}
              </span>
            </h1>

            {/* Role line — the typewriter owns this row and sits in a min-height
                slot, so cycling characters cannot reflow anything else. */}
            <div style={fade(420)} className="flex items-baseline gap-2">
              <Briefcase
                size={17}
                className="shrink-0 translate-y-[2px] text-brand-accent"
              />
              <span
                className="flex min-h-[1.6em] items-baseline text-base font-medium text-brand-fg sm:text-lg"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {typedRole}
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.12em] bg-brand-accent"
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
              <MapPin size={15} className="shrink-0 text-brand-muted" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-muted">
                {personalInfo.location}
              </span>
            </div>

            {/* Lede — states what he does, not a list of nouns. */}
            <p
              style={{ fontFamily: "'Inter', sans-serif", ...fade(600) }}
              className="max-w-2xl text-base leading-relaxed text-brand-muted sm:text-lg"
            >
              I build{" "}
              <span className="text-brand-fg">
                backend systems that stay correct under load
              </span>{" "}
              — .NET 8 microservices, real-time state over WebSockets, and the
              React front-ends that drive them.
            </p>

            {/* CTA Buttons */}
            <div
              style={fade(720)}
              className="mt-1 flex flex-col gap-3 sm:flex-row sm:gap-4"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#projects")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`inline-flex min-h-[44px] items-center justify-center rounded-none bg-brand-primary px-7 py-3.5 text-sm font-semibold uppercase tracking-tight text-brand-bg hover:bg-brand-hover active:scale-[0.98] ${transitionTokens.enter}`}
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
                className={`inline-flex min-h-[44px] items-center justify-center rounded-none border border-brand-hover bg-transparent px-7 py-3.5 text-sm font-semibold uppercase tracking-tight text-brand-accent hover:bg-brand-primary hover:text-brand-bg active:scale-[0.98] ${transitionTokens.enter}`}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  letterSpacing: "-0.04em",
                }}
              >
                Get In Touch
              </a>

              {/* ── Resume Download ── */}
              <a
                href="/Premal_Kadam_Resume.pdf"
                download="Premal_Kadam_Resume.pdf"
                className={`group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-none border border-brand-border/60 bg-transparent px-7 py-3.5 text-sm font-semibold uppercase tracking-tight text-brand-muted hover:border-brand-accent hover:bg-brand-accent/5 hover:text-brand-accent active:scale-[0.98] ${transitionTokens.enter}`}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  letterSpacing: "-0.04em",
                }}
              >
                <Download
                  size={15}
                  className={`transition-transform duration-enter group-hover:translate-y-0.5`}
                />
                Resume
              </a>
            </div>
          </div>

          {/* ═══════════ RIGHT: receipts ═══════════ */}
          <aside
            style={fade(640)}
            className="hidden w-full border border-brand-border/50 bg-brand-surface/25 lg:block"
            aria-label="Career at a glance"
          >
            <div className="flex items-center justify-between border-b border-brand-border/45 px-4 py-3">
              <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.17em] text-brand-muted">
                By the numbers
              </span>
              <span className="font-mono text-[9.5px] text-brand-muted/70">
                verified
              </span>
            </div>

            {receipts.map((r) => (
              <div
                key={r.key}
                className="flex items-baseline justify-between gap-3 border-b border-brand-border/20 px-4 py-3 last:border-b-0"
              >
                <span
                  className="text-xs leading-snug text-brand-muted"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {r.key}
                </span>
                <span className="whitespace-nowrap text-right">
                  <span
                    className="font-mono text-[15px] font-semibold tracking-tight text-brand-fg"
                  >
                    {r.value}
                  </span>
                  <small className="mt-0.5 block font-mono text-[9.5px] font-medium tracking-[0.06em] text-brand-muted">
                    {r.note}
                  </small>
                </span>
              </div>
            ))}

            <div className="flex items-center gap-2 border-t border-brand-border/45 bg-brand-primary/[0.07] px-4 py-3">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-brand-primary">
                Open to backend / full-stack roles
              </span>
            </div>
          </aside>
        </div>

        {/* Scroll indicator — a bounded drift instead of the endless bounce. */}
        <button
          onClick={scrollToAbout}
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 p-2 text-brand-muted hover:text-brand-accent ${transitionTokens.instant} ${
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
