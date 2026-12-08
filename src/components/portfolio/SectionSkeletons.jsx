// src/components/portfolio/SectionSkeletons.jsx
// ─── Drop-in skeleton layouts that match each section's structure ─────────────
// Usage in each section:
//   const [sectionRef, inView] = useInView({ forceVisible: reducedMotion });
//   if (!inView) return <AboutSkeleton ref={sectionRef} />;
//   return <real content with ref={sectionRef} ... />;
//
// The ref must stay on the SKELETON wrapper so the IntersectionObserver fires.
// Each skeleton receives that ref as a prop from its section.
//
// Layout rule: every skeleton is width-constrained by percentage widths inside its
// own container. Fixed px widths are what used to push the Experience section 34px
// past the right edge of a 360px viewport, causing a horizontal scrollbar.
// ─────────────────────────────────────────────────────────────────────────────

import React from "react";
import { Skeleton } from "../ui/skeleton";

// ── Reusable section header skeleton (label + heading) ───────────────────────
const SectionHeaderSkeleton = () => (
  <div className="mb-10 md:mb-12">
    <div className="flex items-center gap-4 mb-10 md:mb-12">
      <Skeleton className="h-3 w-20" />
      <Skeleton className="h-px flex-1" />
    </div>
    <Skeleton className="h-10 md:h-12 w-full max-w-[16rem]" />
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// ABOUT
// ─────────────────────────────────────────────────────────────────────────────
export const AboutSkeleton = React.forwardRef((_, ref) => (
  <section id="about" className="bg-brand-bg py-16 md:py-20">
    <div ref={ref} className="max-w-[87.5rem] mx-auto px-6 sm:px-10">
      <SectionHeaderSkeleton />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        {/* Left – text block */}
        <div className="space-y-4 min-w-0">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-10 w-1/2 mb-6" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-full mt-4" />
          <Skeleton className="h-4 w-4/5" />
        </div>
        {/* Right – 3 highlight cards */}
        <div className="flex flex-col gap-4 min-w-0">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="flex gap-4 sm:gap-5 p-5 sm:p-6 rounded-none border border-brand-border/30"
            >
              <Skeleton className="w-11 h-11 rounded-none flex-shrink-0" />
              <div className="flex-1 min-w-0 space-y-2">
                <Skeleton className="h-4 w-32 max-w-full" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-4/5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
));
AboutSkeleton.displayName = "AboutSkeleton";

// ─────────────────────────────────────────────────────────────────────────────
// SKILLS
// ─────────────────────────────────────────────────────────────────────────────
export const SkillsSkeleton = React.forwardRef((_, ref) => (
  <section id="skills" className="bg-brand-bg py-16 md:py-20">
    <div ref={ref} className="max-w-[87.5rem] mx-auto px-6 sm:px-10">
      <SectionHeaderSkeleton />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="p-5 sm:p-6 rounded-none border border-brand-border/30 bg-brand-surface/10"
          >
            <div className="flex items-center gap-3 mb-4">
              <Skeleton className="w-9 h-9 rounded-none" />
              <Skeleton className="h-4 w-20" />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {Array.from({ length: 4 + (i % 3) }).map((_, j) => (
                <Skeleton key={j} className="h-6 w-16 rounded-none" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
));
SkillsSkeleton.displayName = "SkillsSkeleton";

// ─────────────────────────────────────────────────────────────────────────────
// EXPERIENCE
// ─────────────────────────────────────────────────────────────────────────────
export const ExperienceSkeleton = React.forwardRef((_, ref) => (
  <section id="experience" className="bg-brand-bg py-16 md:py-20">
    <div ref={ref} className="max-w-[87.5rem] mx-auto px-6 sm:px-10">
      <SectionHeaderSkeleton />
      <div className="flex flex-col gap-6 md:gap-8">
        {[0, 1].map((i) => (
          <div key={i} className="flex gap-5 md:gap-10 min-w-0">
            {/* Dot */}
            <div className="hidden md:flex flex-shrink-0">
              <Skeleton className="w-10 h-10 rounded-none" />
            </div>
            {/* Card — `min-w-0` plus percentage widths keeps this inside its track
                at every viewport width. */}
            <div className="flex-1 min-w-0 p-5 sm:p-6 md:p-8 rounded-none border border-brand-border/30 bg-brand-surface/10 space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-2">
                <div className="space-y-2 min-w-0 w-full sm:w-auto">
                  <Skeleton className="h-5 w-40 max-w-full" />
                  <Skeleton className="h-4 w-28 max-w-full" />
                </div>
                <Skeleton className="h-5 w-24 rounded-none flex-shrink-0" />
              </div>
              <div className="space-y-3">
                {Array.from({ length: 3 + i }).map((_, j) => (
                  <div key={j} className="flex gap-2.5">
                    <Skeleton className="h-4 w-4 flex-shrink-0 mt-0.5" />
                    <Skeleton className="h-4 flex-1 min-w-0" />
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Skeleton key={j} className="h-5 w-16 rounded-none" />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
));
ExperienceSkeleton.displayName = "ExperienceSkeleton";

// ─────────────────────────────────────────────────────────────────────────────
// PROJECTS
// ─────────────────────────────────────────────────────────────────────────────
export const ProjectsSkeleton = React.forwardRef((_, ref) => (
  <section id="projects" className="bg-brand-bg py-16 md:py-20">
    <div ref={ref} className="max-w-[87.5rem] mx-auto px-6 sm:px-10">
      <SectionHeaderSkeleton />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-8">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="p-5 sm:p-8 rounded-none border border-brand-border/30 bg-brand-surface/10 space-y-5 min-w-0"
          >
            <div className="flex items-start justify-between gap-4">
              <Skeleton className="w-12 h-12 rounded-none flex-shrink-0" />
              <Skeleton className="h-5 w-16 rounded-none flex-shrink-0" />
            </div>
            <Skeleton className="h-6 w-3/4" />
            {/* Art strip placeholder */}
            <Skeleton className="h-20 w-full rounded-none" />
            <div className="flex gap-6">
              <Skeleton className="h-9 w-16" />
              <Skeleton className="h-9 w-16" />
            </div>
            <div className="space-y-2">
              {Array.from({ length: 2 }).map((_, j) => (
                <div
                  key={j}
                  className="pl-3.5 border-l-2 border-brand-border/30 space-y-1"
                >
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-5/6" />
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {Array.from({ length: 5 + (i % 3) }).map((_, j) => (
                <Skeleton key={j} className="h-6 w-14 rounded-none" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
));
ProjectsSkeleton.displayName = "ProjectsSkeleton";

// ─────────────────────────────────────────────────────────────────────────────
// CREDENTIALS
// ─────────────────────────────────────────────────────────────────────────────
export const CredentialsSkeleton = React.forwardRef((_, ref) => (
  <section id="credentials" className="bg-brand-bg py-16 md:py-20">
    <div ref={ref} className="max-w-[87.5rem] mx-auto px-6 sm:px-10">
      <SectionHeaderSkeleton />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Education */}
        <div className="space-y-4 min-w-0">
          <Skeleton className="h-10 w-40 mb-8" />
          {[0, 1].map((i) => (
            <div
              key={i}
              className="flex items-start gap-4 p-5 sm:p-6 rounded-none border border-brand-border/30 bg-brand-surface/10"
            >
              <Skeleton className="w-11 h-11 rounded-none flex-shrink-0" />
              <div className="flex-1 min-w-0 space-y-2">
                <Skeleton className="h-5 w-48 max-w-full" />
                <Skeleton className="h-4 w-32 max-w-full" />
                <div className="flex flex-wrap gap-3">
                  <Skeleton className="h-3 w-20" />
                  <Skeleton className="h-4 w-16 rounded-none" />
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Certifications */}
        <div className="space-y-3 min-w-0">
          <Skeleton className="h-10 w-48 mb-8" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="flex items-center gap-3.5 p-4 sm:p-5 rounded-none border border-brand-border/30 bg-brand-surface/10"
            >
              <Skeleton className="w-9 h-9 rounded-none flex-shrink-0" />
              <div className="flex-1 min-w-0 space-y-1.5">
                <Skeleton className="h-4 w-full" />
                <div className="flex gap-2">
                  <Skeleton className="h-3 w-14" />
                  <Skeleton className="h-3 w-12" />
                </div>
              </div>
              <Skeleton className="h-6 w-12 rounded-none flex-shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
));
CredentialsSkeleton.displayName = "CredentialsSkeleton";

// ─────────────────────────────────────────────────────────────────────────────
// CONTACT
// ─────────────────────────────────────────────────────────────────────────────
export const ContactSkeleton = React.forwardRef((_, ref) => (
  <section id="contact" className="bg-brand-bg py-20 md:py-28">
    <div ref={ref} className="max-w-[87.5rem] mx-auto px-6 sm:px-10">
      <SectionHeaderSkeleton />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Left – contact info */}
        <div className="space-y-8 min-w-0">
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
          <div className="space-y-4">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-3.5">
                <Skeleton className="w-10 h-10 rounded-none flex-shrink-0" />
                <div className="space-y-1.5 min-w-0">
                  <Skeleton className="h-3 w-12" />
                  <Skeleton className="h-4 w-36 max-w-full" />
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Skeleton className="h-10 w-28 rounded-none" />
            <Skeleton className="h-10 w-24 rounded-none" />
          </div>
        </div>
        {/* Right – form */}
        <div className="space-y-4 min-w-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Skeleton className="h-3 w-10" />
              <Skeleton className="h-11 w-full rounded-none" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-3 w-12" />
              <Skeleton className="h-11 w-full rounded-none" />
            </div>
          </div>
          <div className="space-y-2">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-11 w-full rounded-none" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-32 w-full rounded-none" />
          </div>
          <Skeleton className="h-11 w-40 rounded-none" />
        </div>
      </div>
    </div>
  </section>
));
ContactSkeleton.displayName = "ContactSkeleton";
