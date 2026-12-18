import { useEffect, useState } from "react";

/**
 * Opening curtain: a kanji on black, then a diagonal cut splits the screen open.
 * Plays once per session; skipped entirely for reduced motion. Never blocks
 * interaction — it is pointer-events: none and removes itself.
 */
const KEY = "anime-intro-seen";

export default function Intro({ ready, reducedMotion, onCut }) {
  const [phase, setPhase] = useState(() => {
    if (reducedMotion) return "done";
    try {
      return sessionStorage.getItem(KEY) ? "done" : "hold";
    } catch {
      return "hold";
    }
  });

  useEffect(() => {
    if (phase !== "hold") return undefined;
    // wait for the scene (or 1.6s max) so the reveal shows the world, not black
    const t = setTimeout(() => setPhase("cut"), ready ? 650 : 1600);
    return () => clearTimeout(t);
  }, [phase, ready]);

  useEffect(() => {
    if (phase !== "cut") return undefined;
    onCut?.();
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* private mode */
    }
    const t = setTimeout(() => setPhase("done"), 1100);
    return () => clearTimeout(t);
    // onCut is fired once per cut
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  if (phase === "done") return null;
  return (
    <div className={`intro intro--${phase}`} aria-hidden="true">
      <div className="intro-half intro-half--a" />
      <div className="intro-half intro-half--b" />
      <span className="intro-kanji">斬</span>
      <span className="intro-line" />
    </div>
  );
}
