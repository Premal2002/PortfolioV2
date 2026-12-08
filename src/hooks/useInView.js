import { useEffect, useRef, useState } from "react";

/**
 * Fires once when the referenced element enters the viewport.
 *
 * Notes on the shape:
 *   - `forceVisible` and the no-IntersectionObserver fallback are resolved during
 *     render, so neither can schedule a cascading render.
 *   - Callers pass only plain scalars (`threshold`, `rootMargin`). An options object
 *     literal would rebuild the observer on every parent render, so the values are
 *     destructured here and compared individually.
 *
 * @param {object}  opts
 * @param {number}  [opts.threshold=0.2]
 * @param {string}  [opts.rootMargin]
 * @param {boolean} [opts.forceVisible]
 * @returns {[React.RefObject, boolean]}
 */
export function useInView({ threshold = 0.2, rootMargin, forceVisible = false } = {}) {
  const ref = useRef(null);
  const [observed, setObserved] = useState(false);

  // No IntersectionObserver in this browser: show content, never a blank section.
  const supported =
    typeof window !== "undefined" && typeof IntersectionObserver !== "undefined";

  useEffect(() => {
    if (forceVisible || !supported) return undefined;

    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setObserved(true);
          observer.disconnect(); // animate once — never reverse
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [forceVisible, supported, threshold, rootMargin]);

  return [ref, forceVisible || !supported || observed];
}

// Re-exported from lib/motion so section components keep one import for motion.
export { fadeUp, stagger } from "../lib/motion";
