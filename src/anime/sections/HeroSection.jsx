import { personalInfo } from "../../data/mock";

export default function HeroSection({ chapter }) {
  return (
    <section id={chapter.id} className="hero" aria-labelledby="hero-title">
      <div className="hero-inner">
        <p className="hero-eyebrow">
          <span className="hero-dot" aria-hidden="true" />
          {personalInfo.title} · {personalInfo.location}
        </p>
        <h1 id="hero-title" className="hero-title">
          <span className="hero-first">{personalInfo.firstName}</span>
          <span className="hero-last">{personalInfo.lastName}</span>
        </h1>
        <p className="hero-tag">{personalInfo.tagline}.</p>
        <div className="hero-cta">
          <a href="#battles" className="btn btn--blade">
            See my projects
          </a>
          <a href="/Premal_Kadam_Resume.pdf" className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
            Resume (PDF)
          </a>
        </div>
      </div>
      <p className="hero-hint" aria-hidden="true">
        Tap anywhere to slash<span className="hero-hint-key"> · press <kbd>S</kbd></span>
      </p>
      <a href="#about" className="hero-scroll">
        <span className="sr-only">Scroll to About</span>
        <span className="hero-scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}
