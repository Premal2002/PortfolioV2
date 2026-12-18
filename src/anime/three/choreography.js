/**
 * Choreography: where the camera and the three swords are for each chapter.
 *
 * The scene blends between neighbouring entries as the user scrolls, so each
 * entry is a "key pose", not an animation. Units are world units; a sword is
 * ~4.5 long, pivoting at its guard, blade pointing +Y.
 *
 *   camera.pos / camera.look   camera position and look-at target
 *   anchor.wide / anchor.narrow  offset added to every sword (desktop vs. phone):
 *                              on wide screens the swords sit beside the text,
 *                              on narrow screens they sit behind it
 *   swords[i].p / swords[i].r  position and Euler rotation (radians)
 *   orbit                      optional: swords circle `center` at `speed` rad/s
 *   bob                        idle float amplitude
 */

const PI = Math.PI;

export const choreography = {
  hero: {
    camera: { pos: [0, 3.2, 11], look: [0, 3, 0] },
    anchor: { wide: [3.4, 0, 0], narrow: [0, 2.4, 1.5] },
    swords: [
      { p: [0, 3.2, 0], r: [0, 0.2, 0] },
      { p: [-1.1, 2.6, -0.6], r: [0, -0.4, 0.55] },
      { p: [1.1, 2.6, -0.6], r: [0, 0.4, -0.55] },
    ],
    bob: 0.18,
  },
  about: {
    camera: { pos: [-2.5, 2.8, 9.5], look: [0, 2.6, 0] },
    anchor: { wide: [3.2, 0, 0], narrow: [0, 2.5, -3] },
    swords: [
      { p: [0, 3.8, 0], r: [0, 0, PI / 2] },
      { p: [0, 2.8, 0.2], r: [0, 0, PI / 2] },
      { p: [0, 1.8, 0.4], r: [0, 0, PI / 2] },
    ],
    bob: 0.08,
  },
  techniques: {
    camera: { pos: [0, 4.5, 10], look: [0, 2.5, 0] },
    anchor: { wide: [3.6, 0, 0], narrow: [0, 1.5, -3] },
    swords: [
      { p: [0, 2.5, 0], r: [0.2, 0, 0.25] },
      { p: [0, 2.5, 0], r: [0.2, 0, 0.25] },
      { p: [0, 2.5, 0], r: [0.2, 0, 0.25] },
    ],
    orbit: { radius: 2.2, speed: 0.6 },
    bob: 0.25,
  },
  voyage: {
    camera: { pos: [0, 1.4, 9], look: [-4, 4, -40] },
    anchor: { wide: [2.5, 0, 0], narrow: [0, 0, -1] },
    swords: [
      { p: [0, 1.6, -3], r: [0, 0.3, PI] },
      { p: [-2.4, 1.3, -4.5], r: [0.1, -0.2, PI + 0.12] },
      { p: [2.4, 1.3, -4.5], r: [-0.1, 0.5, PI - 0.12] },
    ],
    bob: 0.05,
  },
  battles: {
    camera: { pos: [0, 3, 8.5], look: [0, 3, 0] },
    anchor: { wide: [3.2, 0, 0], narrow: [0, 1.6, -2.5] },
    swords: [
      { p: [0, 3, 0.5], r: [0, 0, PI / 2 - 0.15] },
      { p: [-0.6, 2.4, 0], r: [0, 0.3, -0.85] },
      { p: [0.6, 2.4, 0], r: [0, -0.3, 0.85] },
    ],
    bob: 0.12,
  },
  dojo: {
    camera: { pos: [0, 5.5, 10], look: [0, 2.2, 0] },
    anchor: { wide: [3, 0, 0], narrow: [0, 1.8, -3] },
    swords: [
      { p: [0, 3.4, 0], r: [0.3, 0.2, PI / 2] },
      { p: [0, 2.5, 0.3], r: [0.3, 0.2, PI / 2] },
      { p: [0, 1.6, 0.6], r: [0.3, 0.2, PI / 2] },
    ],
    bob: 0.06,
  },
  crew: {
    camera: { pos: [0, 2, 11], look: [-2, 8, -30] },
    anchor: { wide: [2.5, 0, 0], narrow: [0, 1, -2] },
    swords: [
      { p: [0, 6.5, -3], r: [0, 0, 0] },
      { p: [-1.6, 5.2, -3.4], r: [0, 0, 0.2] },
      { p: [1.6, 5.2, -3.4], r: [0, 0, -0.2] },
    ],
    bob: 0.3,
  },
};

export function poseFor(id) {
  return choreography[id] ?? choreography.hero;
}
