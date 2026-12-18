/**
 * Visual theme for the anime experience — the one place to retune the look.
 *
 * Everything the 3D scene and the CSS read for colour lives here. CSS gets the
 * same values through `cssVars()` so the DOM panels and the WebGL world can never
 * drift apart.
 */

export const palette = {
  night: "#070b18", // deepest sky / page background
  dusk: "#132a3a", // horizon band
  sea: "#0b2233",
  seaLight: "#1f5a66",
  moon: "#fff4d6",
  ink: "#0d0d0f",
  paper: "#f3ead7",
  blade: "#dfe6ea",
  aura: "#4dffa0", // signature swordsman green
  auraDeep: "#1f7a4d",
  crimson: "#e63946",
  gold: "#d8b25a",
  sakura: "#ffb7c9",
  leaf: "#7fd49a",
};

/**
 * The three blades. Order matters: index 0 is the centre/lead sword in every
 * formation. Names and colours are original; tweak freely.
 */
export const swords = [
  {
    id: "dawn",
    name: "Dawn Edge",
    blade: "#eef3f6",
    handle: "#f2efe6",
    wrap: "#bfa46a",
    tsuba: "round",
    tsubaColor: palette.gold,
    length: 3.4,
  },
  {
    id: "ember",
    name: "Ember Fang",
    blade: "#d8dde1",
    handle: "#7d1620",
    wrap: "#1a0608",
    tsuba: "square",
    tsubaColor: "#3b3b40",
    length: 3.2,
  },
  {
    id: "umbra",
    name: "Umbra Tide",
    blade: "#b9c2c9",
    handle: "#141416",
    wrap: "#4a5a2c",
    tsuba: "flower",
    tsubaColor: "#7a5a2e",
    length: 3.6,
  },
];

/** CSS custom properties, injected on the anime root element. */
export function cssVars() {
  return Object.fromEntries(
    Object.entries(palette).map(([k, v]) => [`--a-${k}`, v]),
  );
}
