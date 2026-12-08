/**
 * Section motion helpers.
 *
 * Two rules are enforced here so individual sections cannot drift apart:
 *   1. When the user prefers reduced motion, every helper returns the *final*
 *      state with no transition, so content is present and still.
 *   2. Every fade reveals content that is already in the layout — nothing is
 *      opacity:0 forever waiting for an observer that might never fire (a
 *      crawler, a print stylesheet, or `IntersectionObserver` disabled).
 */

export function fadeUp(inView, delay = 0, reducedMotion = false) {
  if (reducedMotion) {
    return { opacity: 1, transform: "none", transition: "none" };
  }
  return {
    opacity: inView ? 1 : 0,
    transform: inView ? "translateY(0px)" : "translateY(20px)",
    transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
  };
}

/**
 * Stagger helper — caps the cascade so the Nth item does not wait forever.
 * @param {number} index    item index within the group
 * @param {number} step     ms between items
 * @param {number} start    ms offset for the group
 * @param {number} cap      maximum delay in ms
 */
export function stagger(index, step = 90, start = 160, cap = 520) {
  return start + Math.min(index * step, cap - start);
}
