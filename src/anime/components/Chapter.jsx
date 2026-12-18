import { useInView } from "../../hooks/useInView";

/**
 * Section shell: big kanji watermark, "Chapter 0N" eyebrow, title and subtitle.
 * Content reveals once when it scrolls in (CSS handles the motion and turns it off
 * for reduced-motion users).
 */
export default function Chapter({ chapter, index, children, className = "" }) {
  const [ref, inView] = useInView({ threshold: 0.12 });
  const num = String(index).padStart(2, "0");

  return (
    <section
      id={chapter.id}
      ref={ref}
      aria-labelledby={`${chapter.id}-title`}
      className={`chapter ${inView ? "is-in" : ""} ${className}`}
    >
      <span className="chapter-kanji" aria-hidden="true">
        {chapter.kanji}
      </span>
      <header className="chapter-head">
        <p className="chapter-eyebrow">
          <span>Chapter {num}</span>
          <span aria-hidden="true">—</span>
          <span>{chapter.label}</span>
        </p>
        <h2 id={`${chapter.id}-title`} className="chapter-title">
          {chapter.title}
        </h2>
        {chapter.sub && <p className="chapter-sub">{chapter.sub}</p>}
      </header>
      <div className="chapter-body">{children}</div>
    </section>
  );
}
