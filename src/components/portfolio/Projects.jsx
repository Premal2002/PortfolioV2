import React from "react";
import { projects } from "../../data/mock";
import { ArrowUpRight, Calendar, Github, ExternalLink } from "lucide-react";
import { useInView } from "../../hooks/useInView";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { fadeUp, stagger } from "../../lib/motion";
import { ProjectsSkeleton } from "./SectionSkeletons";
import ProjectArt from "./ProjectArt";

const Projects = () => {
  const reducedMotion = usePrefersReducedMotion();
  const [sectionRef, inView] = useInView({ forceVisible: reducedMotion });
  const motion = (delay) => fadeUp(inView, delay, reducedMotion);

  if (!inView) return <ProjectsSkeleton ref={sectionRef} />;

  return (
    <section id="projects" className="bg-brand-bg py-16 md:py-20">
      <div ref={sectionRef} className="max-w-[87.5rem] mx-auto px-6 sm:px-10">
        <div style={motion(0)} className="flex items-center gap-4 mb-10 md:mb-12">
          <span className="font-mono text-brand-muted text-[11px] font-medium uppercase tracking-[0.2em]">
            04 / Projects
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
          Featured <span className="text-brand-accent">Work</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-8">
          {projects.map((project, idx) => (
            <article
              key={project.title}
              style={motion(stagger(idx, 120))}
              className="group relative flex flex-col rounded-none border border-brand-border/50 bg-brand-surface/15 hover:border-brand-primary/30 hover:bg-brand-surface/30 focus-within:border-brand-primary/30 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-brand-primary/[0.03] blur-[60px] group-hover:bg-brand-primary/[0.07] transition-all duration-500 pointer-events-none" />

              {/* Head: icon, art strip, and links */}
              <div className="relative z-10 flex items-start justify-between gap-4 p-5 sm:p-8 pb-0">
                <div className="w-12 h-12 shrink-0 rounded-none bg-brand-border/40 flex items-center justify-center text-brand-accent group-hover:bg-brand-primary/10 transition-colors duration-300">
                  {project.icon}
                </div>

                <div className="flex items-center gap-3 text-brand-muted shrink-0">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 font-mono text-[11px] font-medium text-brand-muted hover:text-brand-accent transition-colors duration-200 focus-ring"
                    >
                      <Github size={13} />
                      <span>Code</span>
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 font-mono text-[11px] font-medium text-brand-muted hover:text-brand-accent transition-colors duration-200 focus-ring"
                    >
                      <ExternalLink size={13} />
                      <span>Live</span>
                    </a>
                  )}
                  <div className="flex items-center gap-1.5">
                    <Calendar size={12} />
                    <span className="font-mono text-[11px] font-medium">
                      {project.year}
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 px-5 sm:px-8 pt-5">
                <h3
                  className="text-brand-fg font-bold text-xl sm:text-2xl leading-snug group-hover:text-brand-accent transition-colors duration-300"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {project.title}
                </h3>
              </div>

              {/* Architecture sketch — communicates "what this system is" faster than
                  prose, and costs ~2 kB of inline SVG instead of a screenshot. */}
              {project.art && (
                <div className="relative z-10 px-5 sm:px-8 pt-5">
                  <div className="border-y border-brand-border/40 py-4">
                    <ProjectArt name={project.art} />
                  </div>
                </div>
              )}

              {/* Metrics row — the numbers a scanning reader actually retains. */}
              {project.metrics?.length > 0 && (
                <div className="relative z-10 px-5 sm:px-8 pt-5 flex flex-wrap gap-x-8 gap-y-3">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="min-w-0">
                      <div
                        className="text-brand-accent font-bold text-xl leading-none mb-1"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {metric.value}
                      </div>
                      <div className="font-mono text-brand-muted text-[10px] uppercase tracking-[0.12em]">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="relative z-10 px-5 sm:px-8 pt-5">
                <ul className="space-y-2">
                  {project.descriptions.map((desc) => (
                    <li
                      key={desc}
                      className="text-brand-muted text-sm leading-relaxed pl-3.5 border-l-2 border-brand-border/40"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {desc}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer: tech chips pinned to the bottom so cards in a row align */}
              <div className="relative z-10 mt-auto px-5 sm:px-8 py-5 sm:pb-8 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-brand-accent/80 text-[10px] font-medium px-2 py-1 rounded-none border border-brand-border bg-brand-border/15 group-hover:border-brand-primary/30 transition-colors duration-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Whole-card affordance: the title is the link, stretched over the card
                  so the click target is the card itself without nesting <a> elements. */}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 z-20 focus-ring"
                  aria-label={`${project.title} — open repository`}
                >
                  <ArrowUpRight
                    size={18}
                    className="absolute top-5 right-5 sm:top-8 sm:right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-brand-accent"
                    aria-hidden="true"
                  />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
