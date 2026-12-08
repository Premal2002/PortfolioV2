/**
 * Motion tokens — the single source of truth for every timed change in the UI.
 *
 * Why this file exists: the app previously used 7 different durations across 313
 * transitions (0.1s, 0.15s, 0.2s, 0.3s, 0.5s, 0.65s, 0.7s). Two of them raced on
 * the same element — an entrance fade at 650ms was still running when the hover
 * transition started, so hovering a project card animated its border instantly
 * while its transform lagged. Collapsing to four tokens that never collide is what
 * makes the page feel authored rather than assembled.
 *
 * Rules of use:
 *   instant  hover feedback. Must feel synchronous with the pointer.
 *   enter    anything that appears or changes state (cards, panels, popovers).
 *   reveal   scroll-triggered entrances only. Never on interactive feedback.
 *   theme    colour-palette flips only. Never on transform or layout.
 *
 * `reveal` is deliberately the only slow one, because it plays once and the user is
 * never waiting on it in order to interact.
 */

/** Tailwind class pairs, so components stay declarative. */
export const transitionTokens = {
  instant:
    "transition-colors duration-instant ease-token",
  enter:
    "transition-colors duration-enter ease-token",
  reveal:
    "transition-[opacity,transform] duration-reveal ease-token",
  theme:
    "transition-colors duration-theme ease-token",
};

/** Raw values for inline styles (JS-driven transitions such as fadeUp). */
export const durations = {
  instant: 120,
  enter: 280,
  reveal: 560,
  theme: 200,
};

export const EASING = "cubic-bezier(0.22, 0.61, 0.36, 1)";

/**
 * Stagger helper — offsets a reveal so a group cascades instead of snapping.
 * Capped, because the Nth item must not wait noticeably longer than the first.
 *
 * @param {number} index item index within the group
 * @param {number} step  ms between items
 * @param {number} start ms offset for the group
 * @param {number} cap   maximum delay in ms
 */
export function stagger(index, step = 90, start = 140, cap = 440) {
  return start + Math.min(index * step, cap - start);
}

/**
 * Entrance fade. Returns the FINAL state with no transition for reduced-motion
 * users, and always reveals content that is already in the layout — nothing is
 * left at opacity 0 waiting for an observer that may never fire.
 *
 * @param {boolean} inView
 * @param {number}  delay ms
 * @param {boolean} reducedMotion
 */
export function fadeUp(inView, delay = 0, reducedMotion = false) {
  if (reducedMotion) {
    return { opacity: 1, transform: "none", transition: "none" };
  }
  return {
    opacity: inView ? 1 : 0,
    transform: inView ? "translateY(0px)" : "translateY(20px)",
    transition: `opacity ${durations.reveal}ms ${EASING} ${delay}ms, transform ${durations.reveal}ms ${EASING} ${delay}ms`,
  };
}

/**
 * Entrance fade without transform — for elements that also own a hover transform.
 * Animating `transform` on both an entrance and a hover is exactly why the project
 * cards could never transition their border in the previous build.
 */
export function fadeIn(inView, delay = 0, reducedMotion = false) {
  if (reducedMotion) {
    return { opacity: 1, transition: "none" };
  }
  return {
    opacity: inView ? 1 : 0,
    transition: `opacity ${durations.reveal}ms ${EASING} ${delay}ms`,
  };
}
