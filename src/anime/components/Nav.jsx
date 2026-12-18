import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

/**
 * Top bar. Desktop: inline chapter links with the active one underlined by a
 * blade. Mobile: a menu button that opens a full-screen chapter list.
 */
export default function Nav({ chapters, active, name }) {
  const [open, setOpen] = useState(false);
  const links = chapters.filter((c) => c.nav !== false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="nav">
      <a href="#hero" className="nav-brand" onClick={() => setOpen(false)}>
        <span className="nav-mark" aria-hidden="true">
          剣
        </span>
        <span>{name}</span>
      </a>

      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="nav-links"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <span className="nav-toggle-bar nav-toggle-bar--top" aria-hidden="true" />
        <span className="nav-toggle-bar nav-toggle-bar--bottom" aria-hidden="true" />
      </button>

      <nav id="nav-links" className={`nav-links ${open ? "is-open" : ""}`} aria-label="Chapters">
        <ul>
          {links.map((c) => {
            const isActive = chapters[active]?.id === c.id;
            return (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={isActive ? "is-active" : ""}
                  onClick={() => setOpen(false)}
                >
                  <span className="nav-kanji" aria-hidden="true">
                    {c.kanji}
                  </span>
                  {c.label}
                </a>
              </li>
            );
          })}
          <li>
            <Link to="/classic" className="nav-classic">
              Classic site
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
