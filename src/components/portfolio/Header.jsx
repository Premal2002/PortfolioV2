import React, { useState, useEffect, useRef } from "react";
import { navLinks } from "../../data/navigation";
import { Menu, X, Sun, Moon, Download } from "lucide-react";
import CommandPalette from "./CommandPalette";

const HEADER_HEIGHT = 72;

const Header = ({ isDark, onToggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const overlayRef = useRef(null);

  // Scroll tracking: header background + active section.
  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.replace("#", ""));

    const updateActive = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 40);

      let current = "";
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && scrollY >= el.offsetTop - HEADER_HEIGHT - 10) {
          current = sectionIds[i];
          break;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, []);

  // Lock body scroll while the overlay is open, and close it on Escape so the
  // mobile menu never becomes a container the user cannot leave by keyboard.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    if (!mobileOpen) return () => { document.body.style.overflow = ""; };

    const onKeyDown = (event) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // The overlay stays mounted so its opacity transition can play in both directions.
  // That means it must be removed from the tab order *and* the a11y tree while
  // hidden — `pointer-events-none` only stops the mouse, not Tab.
  useEffect(() => {
    const el = overlayRef.current;
    if (!el) return;
    if (mobileOpen) {
      el.removeAttribute("inert");
      el.removeAttribute("aria-hidden");
    } else {
      el.setAttribute("inert", "");
      el.setAttribute("aria-hidden", "true");
    }
  }, [mobileOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const isActive = (href) => href.replace("#", "") === activeSection;

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-colors duration-instant ease-token ${
          scrolled
            ? "bg-brand-bg/95 backdrop-blur-md border-b border-brand-border/50"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[87.5rem] mx-auto px-6 sm:px-10 flex items-center justify-between h-[72px]">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="flex items-center gap-0.5 hover:opacity-80 transition-opacity duration-enter select-none focus-ring"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <span className="text-brand-muted font-medium text-lg">&lt;</span>
            <span className="text-brand-accent font-black text-xl tracking-tight">
              PK
            </span>
            <span className="text-brand-muted font-medium text-base">
              &nbsp;/&gt;
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={isActive(link.href) ? "true" : undefined}
                className={`font-mono text-xs font-medium px-3 py-2 rounded-none transition-colors duration-instant ease-token focus-ring ${
                  isActive(link.href)
                    ? "text-brand-fg bg-brand-border/40"
                    : "text-brand-muted hover:text-brand-fg hover:bg-brand-border/40"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right side: palette hint + theme toggle + Resume + CTA */}
          <div className="hidden md:flex items-center gap-2">
            <CommandPalette
              isDark={isDark}
              onToggleTheme={onToggleTheme}
            />

            <button
              onClick={onToggleTheme}
              className="text-brand-muted hover:text-brand-accent transition-colors duration-instant ease-token p-2 rounded-none hover:bg-brand-border/40 focus-ring"
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <a
              href="/Premal_Kadam_Resume.pdf"
              download="Premal_Kadam_Resume.pdf"
              className="inline-flex items-center gap-1.5 text-brand-muted text-xs font-medium px-3.5 py-2 rounded-none border border-brand-border/50 hover:border-brand-accent hover:text-brand-accent hover:bg-brand-accent/5 transition-colors duration-enter ease-token group focus-ring"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <Download
                size={13}
                className="group-hover:translate-y-0.5 transition-transform duration-enter ease-token"
              />
              Resume
            </a>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="inline-flex items-center justify-center bg-brand-primary text-brand-bg font-semibold text-xs px-5 py-2.5 rounded-none hover:bg-brand-hover active:scale-[0.98] transition-colors duration-enter ease-token focus-ring"
              style={{
                fontFamily: "'Inter', sans-serif",
                letterSpacing: "-0.04em",
              }}
            >
              Let's Talk
            </a>
          </div>

          {/* Mobile: theme toggle + hamburger */}
          <div className="md:hidden flex items-center gap-1">
            <button
              onClick={onToggleTheme}
              className="text-brand-muted hover:text-brand-accent transition-colors duration-instant ease-token p-2 rounded-none focus-ring"
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button
              className="text-brand-accent p-2 z-[60] relative focus-ring"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-overlay"
            >
              {/* Animate between hamburger and X */}
              <span
                className={`absolute inset-0 flex items-center justify-center transition-colors duration-enter ease-token ${
                  mobileOpen ? "opacity-100 rotate-0" : "opacity-0 rotate-90"
                }`}
              >
                <X size={22} />
              </span>
              <span
                className={`flex items-center justify-center transition-colors duration-enter ease-token ${
                  mobileOpen ? "opacity-0 -rotate-90" : "opacity-100 rotate-0"
                }`}
              >
                <Menu size={22} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Full-screen mobile overlay ─────────────────────────────────────── */}
      {/* Always in the DOM so CSS transitions animate both open AND close. The
          `inert` attribute (set in the effect above) removes it from the tab order
          and the a11y tree while hidden — `pointer-events-none` alone does not. */}
      <div
        id="mobile-nav-overlay"
        ref={overlayRef}
        className={`fixed inset-0 z-40 md:hidden flex flex-col overflow-y-auto transition-colors duration-enter ease-token ease-in-out ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        style={{ background: "rgb(var(--brand-bg))" }}
      >
        {/* Top fade gradient for depth */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-brand-primary/5 to-transparent pointer-events-none" />

        {/* Nav links — vertically centered */}
        <nav className="flex flex-col items-center justify-center flex-1 gap-1.5 px-6 pt-24">
          {navLinks.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`w-full text-center font-semibold text-xl px-6 py-3.5 rounded-none transition-colors duration-enter ease-token focus-ring ${
                isActive(link.href)
                  ? "text-brand-fg bg-brand-border/40"
                  : "text-brand-muted hover:text-brand-fg hover:bg-brand-border/40"
              }`}
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                // Stagger slide-up: each link delays by 40ms × its index
                transitionDelay: mobileOpen ? `${idx * 40}ms` : "0ms",
                transform: mobileOpen ? "translateY(0)" : "translateY(16px)",
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Bottom action buttons */}
        <div
          className="px-6 pb-10 pt-4 flex flex-col gap-3"
          style={{
            transitionDelay: mobileOpen ? `${navLinks.length * 40}ms` : "0ms",
            transform: mobileOpen ? "translateY(0)" : "translateY(16px)",
            transition: "transform 280ms cubic-bezier(0.22, 0.61, 0.36, 1)",
          }}
        >
          <a
            href="/Premal_Kadam_Resume.pdf"
            download="Premal_Kadam_Resume.pdf"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-brand-muted text-sm font-medium rounded-none border border-brand-border/50 hover:border-brand-accent hover:text-brand-accent hover:bg-brand-accent/5 transition-colors duration-enter ease-token focus-ring"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <Download size={15} />
            Download Resume
          </a>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="inline-flex items-center justify-center bg-brand-primary text-brand-bg font-semibold text-sm px-6 py-3.5 rounded-none hover:bg-brand-hover transition-colors duration-enter ease-token w-full focus-ring"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Let's Talk
          </a>
        </div>
      </div>
    </>
  );
};

export default Header;
