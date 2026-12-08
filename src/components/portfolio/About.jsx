// src/components/portfolio/About.jsx
import React from "react";
import { personalInfo } from "../../data/mock";
import { Terminal, Cloud, Zap } from "lucide-react";
import { useInView } from "../../hooks/useInView";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { fadeUp, stagger } from "../../lib/motion";
import { AboutSkeleton } from "./SectionSkeletons";

const highlights = [
  {
    icon: Terminal,
    title: "Backend Enthusiast",
    desc: "Building robust .NET 8 microservices with Clean Architecture, DDD, and CQRS patterns.",
  },
  {
    icon: Cloud,
    title: "Cloud-Native",
    desc: "Azure certified. Designing containerized, scalable systems with Docker & modern DevOps.",
  },
  {
    icon: Zap,
    title: "Full-Stack Capable",
    desc: "Crafting responsive interfaces with React, Next.js, Angular, and interactive visualizations.",
  },
];

const About = () => {
  const reducedMotion = usePrefersReducedMotion();
  // Reduced-motion users skip the skeleton entirely: content is painted immediately
  // and nothing is deferred behind an observer that may never fire.
  const [sectionRef, inView] = useInView({ forceVisible: reducedMotion });
  const motion = (delay) => fadeUp(inView, delay, reducedMotion);

  if (!inView) return <AboutSkeleton ref={sectionRef} />;

  return (
    <section id="about" className="bg-brand-bg py-16 md:py-20">
      <div ref={sectionRef} className="max-w-[87.5rem] mx-auto px-6 sm:px-10">
        {/* Section label */}
        <div style={motion(0)} className="flex items-center gap-4 mb-10 md:mb-12">
          <span className="font-mono text-brand-muted text-[11px] font-medium uppercase tracking-[0.2em]">
            01 / About
          </span>
          <div className="h-px flex-1 bg-brand-border/50" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left — text */}
          <div style={motion(100)}>
            <h2
              className="text-brand-fg font-black text-3xl sm:text-4xl md:text-5xl leading-tight mb-6 md:mb-8 uppercase"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Crafting Modern{" "}
              <span className="text-brand-accent">Software</span> Solutions
            </h2>
            <p
              className="text-brand-muted text-base md:text-lg leading-relaxed mb-5"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {personalInfo.summary}
            </p>
            <p
              className="text-brand-muted text-base md:text-lg leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {personalInfo.summaryExtended}
            </p>
          </div>

          {/* Right — highlight cards */}
          <div className="flex flex-col gap-4">
            {highlights.map((item, i) => (
              <div
                key={item.title}
                style={motion(stagger(i))}
                className="group flex gap-4 sm:gap-5 p-5 sm:p-6 rounded-none border border-brand-border/50 bg-brand-surface/30 hover:bg-brand-border/30 hover:border-brand-primary/30 transition-colors duration-enter ease-token cursor-default"
              >
                <div className="flex-shrink-0 w-11 h-11 rounded-none bg-brand-border/50 flex items-center justify-center group-hover:bg-brand-primary/10 transition-colors duration-enter">
                  <item.icon size={20} className="text-brand-accent" />
                </div>
                <div>
                  <h3
                    className="text-brand-fg font-semibold text-base mb-1"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-brand-muted text-sm leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
