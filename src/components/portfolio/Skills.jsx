// src/components/portfolio/Skills.jsx
import React from "react";
import { skills } from "../../data/mock";
import { useInView } from "../../hooks/useInView";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { fadeUp, stagger } from "../../lib/motion";
import { SkillsSkeleton } from "./SectionSkeletons";

const Skills = () => {
  const skillCategories = Object.values(skills);
  const reducedMotion = usePrefersReducedMotion();
  const [sectionRef, inView] = useInView({ forceVisible: reducedMotion });
  const motion = (delay) => fadeUp(inView, delay, reducedMotion);

  if (!inView) return <SkillsSkeleton ref={sectionRef} />;

  return (
    <section id="skills" className="bg-brand-bg py-16 md:py-20">
      <div ref={sectionRef} className="max-w-[87.5rem] mx-auto px-6 sm:px-10">
        {/* Section label */}
        <div style={motion(0)} className="flex items-center gap-4 mb-10 md:mb-12">
          <span className="font-mono text-brand-muted text-[11px] font-medium uppercase tracking-[0.2em]">
            02 / Skills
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
          Tech <span className="text-brand-accent">Stack</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {skillCategories.map((category, idx) => (
            <div
              key={category.title}
              style={motion(stagger(idx, 70))}
              className="group p-5 sm:p-6 rounded-none border border-brand-border/50 bg-brand-surface/20 hover:border-brand-primary/30 hover:bg-brand-surface/40 transition-colors duration-enter ease-token"
            >
              {/* Card header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-none bg-brand-border/50 flex items-center justify-center text-brand-accent group-hover:bg-brand-primary/10 transition-colors duration-enter ease-token">
                  {category.icon}
                </div>
                <h3
                  className="text-brand-fg font-semibold text-sm"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {category.title}
                </h3>
              </div>

              {/* Skills tags — mono type marks these as the technical plain-text layer */}
              <div className="flex flex-wrap gap-1.5">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-brand-accent/90 text-[11px] font-medium px-2.5 py-1 rounded-none border border-brand-border bg-brand-border/20 hover:bg-brand-primary/10 hover:border-brand-primary/40 transition-colors duration-instant ease-token cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
