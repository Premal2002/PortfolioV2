import React from "react";
import { personalInfo, navLinks } from "../../data/mock";
import { Heart, Download } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-brand-surface/30 border-t border-brand-border/40 py-10 md:py-12">
      <div className="max-w-[87.5rem] mx-auto px-6 sm:px-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-7 md:gap-8">
          {/* Brand */}
          <div>
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="inline-flex items-center gap-0.5 hover:opacity-80 transition-opacity duration-enter select-none mb-2 focus-ring"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <span className="text-brand-muted font-medium text-xl">&lt;</span>
              <span className="text-brand-accent font-black text-2xl tracking-tight">
                PK
              </span>
              <span className="text-brand-muted font-medium text-lg">
                &nbsp;/&gt;
              </span>
            </a>
            <p
              className="text-brand-muted text-sm max-w-xs"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {personalInfo.title} based in {personalInfo.location}
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector(link.href)
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex min-h-[24px] items-center font-mono text-brand-muted text-[11px] uppercase tracking-[0.1em] hover:text-brand-accent transition-colors duration-instant ease-token focus-ring"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* ── Resume download — utility placement, right side ── */}
          <a
            href="/Premal_Kadam_Resume.pdf"
            download="Premal_Kadam_Resume.pdf"
            className="inline-flex items-center gap-2 text-brand-muted text-xs font-medium px-4 py-2.5 rounded-none border border-brand-border/50 hover:border-brand-accent hover:text-brand-accent hover:bg-brand-accent/5 transition-colors duration-enter ease-token group flex-shrink-0 focus-ring"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <Download
              size={13}
              className="group-hover:translate-y-0.5 transition-transform duration-enter"
            />
            Download Resume
          </a>
        </div>

        {/* Divider */}
        <div className="h-px bg-brand-border/40 my-7" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="text-brand-muted text-xs flex items-center gap-1"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            &copy; {new Date().getFullYear()} {personalInfo.name}. Built with{" "}
            <Heart size={11} className="text-brand-accent inline" /> and code.
          </p>
          <p className="font-mono text-brand-muted/60 text-[10px] uppercase tracking-[0.12em]">
            {personalInfo.location}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
