import { useEffect, useState } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

/**
 * Tracks the user's reduced-motion preference.
 *
 * Every continuous or looping animation in the page reads this and either stops
 * or degrades to a static end state. Looping motion is the single most common
 * cause of motion sickness on portfolio sites, and it is a vestibular-accessibility
 * requirement, not a preference.
 *
 * @returns {boolean} true when the user has asked the OS to reduce motion
 */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window === "undefined" ? false : window.matchMedia(QUERY).matches
  );

  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const onChange = (event) => setReduced(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}
