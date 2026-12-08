import React from "react";
import { education, certifications } from "../../data/mock";
import { GraduationCap, Award, BadgeCheck, ExternalLink } from "lucide-react";
import { useInView } from "../../hooks/useInView";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { fadeUp, stagger } from "../../lib/motion";
import { CredentialsSkeleton } from "./SectionSkeletons";

const Credentials = () => {
  const reducedMotion = usePrefersReducedMotion();
  const [sectionRef, inView] = useInView({ forceVisible: reducedMotion });
  const motion = (delay) => fadeUp(inView, delay, reducedMotion);

  if (!inView) return <CredentialsSkeleton ref={sectionRef} />;

  return (
    <section id="credentials" className="bg-brand-bg py-16 md:py-20">
      <div ref={sectionRef} className="max-w-[87.5rem] mx-auto px-6 sm:px-10">
        {/* Section label */}
        <div style={motion(0)} className="flex items-center gap-4 mb-10 md:mb-12">
          <span className="font-mono text-brand-muted text-[11px] font-medium uppercase tracking-[0.2em]">
            05 / Credentials
          </span>
          <div className="h-px flex-1 bg-brand-border/50" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Education */}
          <div>
            <h2
              className="text-brand-fg font-black text-3xl sm:text-4xl md:text-5xl leading-tight mb-8 md:mb-12 uppercase"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                ...motion(80),
              }}
            >
              Edu<span className="text-brand-accent">cation</span>
            </h2>

            <div className="flex flex-col gap-4">
              {education.map((edu, idx) => (
                <div
                  key={edu.degree}
                  style={motion(stagger(idx, 90))}
                  className="group p-5 sm:p-6 rounded-none border border-brand-border/50 bg-brand-surface/20 hover:border-brand-primary/20 hover:bg-brand-surface/30 transition-colors duration-enter ease-token"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-11 h-11 rounded-none bg-brand-border/50 flex items-center justify-center group-hover:bg-brand-primary/10 transition-colors duration-enter ease-token">
                      <GraduationCap size={20} className="text-brand-accent" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3
                        className="text-brand-fg font-semibold text-base sm:text-lg mb-1"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {edu.degree}
                      </h3>
                      <p
                        className="text-brand-accent text-sm font-medium mb-2"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {edu.institution}
                      </p>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-brand-muted text-[11px] uppercase tracking-[0.08em]">
                          {edu.period}
                        </span>
                        <span className="font-mono text-brand-accent/80 text-[10px] font-semibold px-2 py-0.5 rounded-none bg-brand-border/30 border border-brand-border/40">
                          {edu.score}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h2
              className="text-brand-fg font-black text-3xl sm:text-4xl md:text-5xl leading-tight mb-8 md:mb-12 uppercase"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                ...motion(120),
              }}
            >
              Certi<span className="text-brand-accent">fications</span>
            </h2>

            <div className="flex flex-col gap-3">
              {certifications.map((cert, idx) => (
                <div
                  key={cert.name}
                  style={motion(stagger(idx, 60, 200, 480))}
                  className="group flex items-center gap-3.5 p-4 sm:p-5 rounded-none border border-brand-border/50 bg-brand-surface/20 hover:border-brand-primary/20 hover:bg-brand-surface/30 transition-colors duration-enter ease-token"
                >
                  {/* Icon */}
                  <div className="flex-shrink-0 w-9 h-9 rounded-none bg-brand-border/50 flex items-center justify-center group-hover:bg-brand-primary/10 transition-colors duration-enter ease-token">
                    {idx === 0 ? (
                      <BadgeCheck size={18} className="text-brand-accent" />
                    ) : (
                      <Award size={18} className="text-brand-accent" />
                    )}
                  </div>

                  {/* Info — two lines max, so a long certificate name cannot push the
                      row taller than its neighbours. */}
                  <div className="flex-1 min-w-0">
                    <h3
                      className="text-brand-fg font-medium text-sm leading-snug line-clamp-2"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {cert.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="font-mono text-brand-muted text-[10px] uppercase tracking-[0.06em]">
                        {cert.issuer}
                      </span>
                      <span className="text-brand-border">·</span>
                      <span className="font-mono text-brand-muted text-[10px] uppercase tracking-[0.06em]">
                        {cert.date}
                      </span>
                    </div>
                  </div>

                  {/* View link — only rendered when a link exists. */}
                  {cert.link ? (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[24px] flex-shrink-0 items-center gap-1.5 px-2.5 py-1.5 rounded-none font-mono text-[10px] font-medium border border-brand-border/60 text-brand-muted hover:border-brand-primary/50 hover:text-brand-accent hover:bg-brand-primary/5 transition-colors duration-instant ease-token focus-ring"
                      title={`View ${cert.name} certificate`}
                    >
                      <ExternalLink size={11} />
                      <span className="hidden sm:inline">View</span>
                    </a>
                  ) : (
                    // Invisible placeholder keeps the row rhythm identical.
                    <div className="flex-shrink-0 w-[52px] sm:w-[60px]" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Credentials;
