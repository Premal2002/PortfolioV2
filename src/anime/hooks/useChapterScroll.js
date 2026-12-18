import { useEffect, useRef, useState } from "react";

/**
 * Tracks scroll as a fractional chapter index: 0 = first chapter centred in the
 * viewport, 2.5 = halfway between the 3rd and 4th chapter centres.
 *
 * `onProgress` gets every change (rAF-throttled) and is meant for imperative
 * consumers like the 3D engine. The returned `active` index is React state and
 * only changes when the nearest chapter changes, so the page re-renders a handful
 * of times per full scroll, not per frame.
 */
export function useChapterScroll(ids, onProgress) {
  const [active, setActive] = useState(0);
  const cb = useRef(onProgress);
  useEffect(() => {
    cb.current = onProgress;
  }, [onProgress]);

  useEffect(() => {
    let centers = [];
    let raf = 0;
    let lastActive = -1;

    const measure = () => {
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      centers = ids.map((id) => {
        const el = document.getElementById(id);
        if (!el) return 0;
        const r = el.getBoundingClientRect();
        const c = r.top + window.scrollY + r.height / 2;
        return Math.min(c, max + vh / 2); // last chapter must be reachable
      });
    };

    const compute = () => {
      raf = 0;
      const y = window.scrollY + window.innerHeight / 2;
      let value = 0;
      if (y >= centers[centers.length - 1]) value = centers.length - 1;
      else {
        for (let i = 0; i < centers.length - 1; i++) {
          if (y < centers[i + 1]) {
            const span = Math.max(centers[i + 1] - centers[i], 1);
            value = i + Math.max(0, (y - centers[i]) / span);
            break;
          }
        }
      }
      cb.current?.(value);
      const a = Math.round(value);
      if (a !== lastActive) {
        lastActive = a;
        setActive(a);
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };
    const remeasure = () => {
      measure();
      schedule();
    };

    remeasure();
    const ro = new ResizeObserver(remeasure);
    ro.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(raf);
    };
    // ids is static config
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return active;
}
