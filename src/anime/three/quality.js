/**
 * Picks a render budget for the device before the first frame, so phones never
 * start at a cost they cannot hold. The engine can still step DPR down at runtime
 * if frames run long (see Engine.js → adaptive DPR).
 */

const TIERS = {
  low: { maxDpr: 1, antialias: false, petals: 220, stars: 500, oceanSegments: 64 },
  medium: { maxDpr: 1.5, antialias: true, petals: 480, stars: 900, oceanSegments: 110 },
  high: { maxDpr: 2, antialias: true, petals: 1000, stars: 1600, oceanSegments: 160 },
};

export function detectQuality() {
  if (typeof window === "undefined") return { tier: "medium", ...TIERS.medium };

  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 4;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const narrow = window.innerWidth < 768;
  const weak = cores <= 4 || memory <= 3;

  let tier = "high";
  if (coarse || narrow) tier = weak ? "low" : "medium";
  else if (weak) tier = "medium";

  return { tier, ...TIERS[tier] };
}

export function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}
