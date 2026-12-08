import { useEffect, useMemo, useState } from "react";

const DEFAULT_PHRASES = ["Developer", "Designer", "Creator"];

/**
 * useTypewriter — type, delete, and cycle through phrases.
 *
 * Motion-safety contract:
 *   - `enabled: false` (the caller's reduced-motion flag) returns the first phrase
 *     and never schedules a timer. Derived during render, so flipping the preference
 *     cannot cause a cascading render.
 *   - Every setState happens inside a timeout callback, never in the effect body,
 *     and every pending timer is cleared on unmount or preference change.
 *
 * Callers must give the output a fixed-width host element: a typewriter in normal
 * inline flow reflows every sibling on every keystroke, which is the main reason
 * this effect reads as jittery rather than deliberate.
 *
 * @param {string[]} phrases      strings to cycle through
 * @param {number}   typeSpeed    ms per character while typing
 * @param {number}   deleteSpeed  ms per character while deleting
 * @param {number}   pauseAfter   ms to hold a fully typed phrase
 * @param {number}   pauseBefore  ms to hold before the next phrase
 * @param {boolean}  enabled      false = static first phrase, no timers
 * @returns {string} the currently displayed substring
 */
export function useTypewriter({
  phrases = DEFAULT_PHRASES,
  typeSpeed = 80,
  deleteSpeed = 40,
  pauseAfter = 1800,
  pauseBefore = 400,
  enabled = true,
} = {}) {
  // Stable identity — callers pass array literals, so compare by content.
  const key = phrases.join("\u0000");
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const list = useMemo(() => phrases, [key]);

  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!enabled) return undefined;

    const phrase = list[index] ?? "";
    const atEnd = displayed === phrase;
    const atStart = displayed === "";

    let delay;
    let step;

    if (!deleting && atEnd) {
      // Fully typed → hold, then begin deleting.
      delay = pauseAfter;
      step = () => setDeleting(true);
    } else if (deleting && atStart) {
      // Fully deleted → hold, then advance to the next phrase.
      delay = pauseBefore;
      step = () => {
        setDeleting(false);
        setIndex((i) => (i + 1) % Math.max(list.length, 1));
      };
    } else if (deleting) {
      delay = deleteSpeed;
      step = () => setDisplayed((prev) => prev.slice(0, -1));
    } else {
      delay = typeSpeed;
      step = () => setDisplayed(() => phrase.slice(0, displayed.length + 1));
    }

    const id = setTimeout(step, delay);
    return () => clearTimeout(id);
  }, [
    enabled,
    list,
    index,
    deleting,
    displayed,
    typeSpeed,
    deleteSpeed,
    pauseAfter,
    pauseBefore,
  ]);

  // Static first phrase for reduced-motion users — derived, never a state write.
  return enabled ? displayed : list[0] ?? "";
}
