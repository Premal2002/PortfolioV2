import React from "react";
import { projects } from "../../data/mock";
import { ArrowUpRight, Calendar, Github, Monitor, Lock, LayoutPanelLeft } from "lucide-react";
import { useInView } from "../../hooks/useInView";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { fadeIn, stagger, transitionTokens } from "../../lib/motion";
import { ProjectsSkeleton } from "./SectionSkeletons";
import ProjectArt from "./ProjectArt";

/**
 * Derive the honest link set for a card.
 *
 * A portfolio loses credibility the moment one "Live demo" button 404s, so the card
 * states exactly what exists: a deployed demo, an architecture explorer, a source
 * repo, a second frontend repo, or nothing (private). Order matters — the strongest
 * first.
 */
const buildLinks = (project) => {
  const links = [];
  if (project.demo) {
    links.push({
      href: project.demo,
      label: "Demo",
      icon: Monitor,
      primary: true,
    });
  }
  if (project.github) {
    links.push({ href: project.github, label: "Source", icon: Github });
  }
  if (project.frontend) {
    links.push({
      href: project.frontend,
      label: "Frontend",
      icon: LayoutPanelLeft,
    });
  }
  return links;
};

const Projects = () => {
  const reducedMotion = usePrefersReducedMotion();
  const [sectionRef, inView] = useInView({ forceVisible: reducedMotion });

  // Entrance uses opacity only, never transform. The cards own a hover transform,
  // and animating the same property from two sources is what previously made the
  // hover state snap while its transform lagged.
  const motion = (delay) => fadeIn(inView, delay, reducedMotion);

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
          style={{ fontFamily: "'Space Grotesk', sans-serif", ...motion(80) }}
        >
          Featured <span className="text-brand-accent">Work</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-8">
          {projects.map((project, idx) => {
            const links = buildLinks(project);

            return (
              <article
                key={project.title}
                style={motion(stagger(idx, 80))}
                className={`group relative flex flex-col overflow-hidden rounded-none border border-brand-border/50 bg-brand-surface/15 hover:border-brand-accent/35 hover:bg-brand-surface/30 ${transitionTokens.enter}`}
              >
                <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 bg-brand-primary/[0.03] blur-[60px] group-hover:bg-brand-primary/[0.07] transition-colors duration-enter" />

                {/* ── Head ── */}
                <div className="relative z-10 flex items-start justify-between gap-3 p-5 pb-0 sm:p-7 sm:pb-0">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-none bg-brand-border/40 text-brand-accent transition-colors duration-enter group-hover:bg-brand-primary/10">
                    {project.icon}
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center justify-end gap-x-3 gap-y-1.5">
                    <div className="flex items-center gap-1.5 text-brand-muted">
                      <Calendar size={12} />
                      <span className="font-mono text-[11px] font-medium">
                        {project.year}
                      </span>
                    </div>
                  </div>
                </div>

                {/* ── Title ── */}
                <div className="relative z-10 px-5 pt-4 sm:px-7">
                  <h3
                    className="text-brand-fg text-xl font-bold leading-snug transition-colors duration-enter group-hover:text-brand-accent sm:text-2xl"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {project.title}
                  </h3>
                </div>

                {/* ── Architecture strip ── */}
                {project.art && (
                  <div className="relative z-10 mt-4 px-5 sm:px-7">
                    <div className="border-y border-brand-border/40 py-4">
                      <ProjectArt name={project.art} />
                    </div>
                  </div>
                )}

                {/* ── Metrics ── */}
                {project.metrics?.length > 0 && (
                  <div className="relative z-10 flex flex-wrap gap-x-8 gap-y-3 px-5 pt-4 sm:px-7">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="min-w-0">
                        <div
                          className="mb-1 text-xl font-bold leading-none text-brand-accent"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {metric.value}
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-brand-muted">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* ── Description ── */}
                <div className="relative z-10 px-5 pt-4 sm:px-7">
                  <ul className="space-y-2">
                    {project.descriptions.map((desc) => (
                      <li
                        key={desc}
                        className="border-l-2 border-brand-border/40 pl-3.5 text-sm leading-relaxed text-brand-muted"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {desc}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* ── Footer: chips + honest links ── */}
                <div className="relative z-10 mt-auto flex flex-col gap-4 px-5 py-5 sm:px-7 sm:pb-7">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-none border border-brand-border bg-brand-border/15 px-2 py-1 font-mono text-[10px] font-medium text-brand-accent/80 transition-colors duration-enter group-hover:border-brand-primary/30"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {links.length > 0 ? (
                    <div className="flex flex-wrap items-center gap-2">
                      {links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`focus-ring inline-flex min-h-[34px] items-center gap-1.5 rounded-none border px-3 py-2 font-mono text-[11px] font-medium ${
                            link.primary
                              ? "border-brand-primary bg-brand-primary text-brand-bg hover:bg-brand-hover"
                              : "border-brand-border/60 text-brand-muted hover:border-brand-accent hover:text-brand-accent hover:bg-brand-accent/5"
                          } ${transitionTokens.instant}`}
                        >
                          <link.icon size={12} />
                          {link.label}
                          <ArrowUpRight size={11} className="opacity-60" />
                        </a>
                      ))}
                    </div>
                  ) : (
                    // State the truth instead of hiding the footer.
                    <div className="inline-flex min-h-[34px] items-center gap-1.5 rounded-none border border-brand-border/40 px-3 py-2 font-mono text-[11px] text-brand-muted/70">
                      <Lock size={12} />
                      Private repository — available on request
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
