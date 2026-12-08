// src/components/portfolio/Experience.jsx
import React from "react";
import { experience } from "../../data/mock";
import { Building2, ChevronRight } from "lucide-react";
import { useInView } from "../../hooks/useInView";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { fadeUp, stagger } from "../../lib/motion";
import { ExperienceSkeleton } from "./SectionSkeletons";

const Experience = () => {
  const reducedMotion = usePrefersReducedMotion();
  const [sectionRef, inView] = useInView({ forceVisible: reducedMotion });
  const motion = (delay) => fadeUp(inView, delay, reducedMotion);

  if (!inView) return <ExperienceSkeleton ref={sectionRef} />;

  return (
    <section id="experience" className="bg-brand-bg py-16 md:py-20">
      <div ref={sectionRef} className="max-w-[87.5rem] mx-auto px-6 sm:px-10">
        {/* Section label */}
        <div style={motion(0)} className="flex items-center gap-4 mb-10 md:mb-12">
          <span className="font-mono text-brand-muted text-[11px] font-medium uppercase tracking-[0.2em]">
            03 / Experience
          </span>
          <div className="h-px flex-1 bg-brand-border/50" />
        </div>

        <h2
          className="text-brand-fg font-black text-3xl sm:text-4xl md:text-5xl leading-tight mb-10 md:mb-14 uppercase"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            ...motion(80),
          }}
        >
          Work <span className="text-brand-accent">History</span>
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-brand-border/60 hidden md:block" />

          <div className="flex flex-col gap-6 md:gap-8">
            {experience.map((exp, idx) => (
              <div
                key={exp.company}
                style={motion(stagger(idx, 110))}
                className="relative group"
              >
                <div className="flex gap-5 md:gap-10">
                  {/* Timeline dot */}
                  <div className="hidden md:flex flex-shrink-0 relative z-10">
                    <div
                      className={`w-10 h-10 rounded-none flex items-center justify-center border-2 transition-colors duration-enter ease-token ${
                        exp.current
                          ? "bg-brand-primary border-brand-primary"
                          : "bg-brand-surface border-brand-border group-hover:border-brand-primary/50"
                      }`}
                    >
                      <Building2
                        size={17}
                        className={
                          exp.current ? "text-brand-bg" : "text-brand-muted"
                        }
                      />
                    </div>
                  </div>

                  {/* Content card. `min-w-0` lets long strings wrap instead of
                      forcing the card wider than its grid track. */}
                  <div className="flex-1 min-w-0 p-5 sm:p-6 md:p-8 rounded-none border border-brand-border/50 bg-brand-surface/20 group-hover:border-brand-primary/20 group-hover:bg-brand-surface/30 transition-colors duration-enter ease-token">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                      <div className="min-w-0">
                        <h3
                          className="text-brand-fg font-bold text-lg sm:text-xl mb-1"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {exp.role}
                        </h3>
                        <span
                          className="text-brand-accent text-sm font-medium"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          {exp.company}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {exp.current && (
                          <span className="font-mono text-brand-bg text-[10px] font-semibold px-2 py-1 bg-brand-primary rounded-none uppercase tracking-[0.1em]">
                            Current
                          </span>
                        )}
                        <span className="font-mono text-brand-muted text-[11px] uppercase tracking-[0.08em]">
                          {exp.period}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2.5 mb-5">
                      {exp.descriptions.map((desc) => (
                        <li key={desc} className="flex gap-2.5 items-start">
                          <ChevronRight
                            size={15}
                            className="text-brand-hover mt-1 flex-shrink-0"
                          />
                          <span
                            className="text-brand-muted text-sm leading-relaxed"
                            style={{ fontFamily: "'Inter', sans-serif" }}
                          >
                            {desc}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-brand-accent/80 text-[11px] font-medium px-2 py-0.5 rounded-none bg-brand-border/20 border border-brand-border/40"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
