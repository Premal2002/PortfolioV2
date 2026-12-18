import * as THREE from "three";
import { Engine } from "./Engine";
import { palette } from "../config/theme";
import { createSky } from "./systems/sky";
import { createOcean } from "./systems/ocean";
import { createKatanas } from "./systems/katanas";
import { createPetals } from "./systems/petals";
import { createSlashes } from "./systems/slashes";
import { createCameraRig } from "./systems/cameraRig";

/**
 * Assembles the world. This is the only file that knows which systems exist —
 * add, remove or reorder them here. Order = update order: the camera moves
 * first so everything else reads this frame's camera.
 */
export function createWorld(canvas, { quality, reducedMotion, chapterIds }) {
  const engine = new Engine(canvas, { quality, reducedMotion });
  const { scene } = engine;

  scene.fog = new THREE.Fog(palette.dusk, 40, 200);
  scene.add(new THREE.HemisphereLight("#9fc4ff", "#0b2233", 1.1));
  const moonLight = new THREE.DirectionalLight("#fff1d0", 2.2);
  moonLight.position.set(-6, 10, 8);
  scene.add(moonLight);
  const rim = new THREE.DirectionalLight(palette.aura, 1.2);
  rim.position.set(6, 2, -6);
  scene.add(rim);

  engine.add(createCameraRig({ chapterIds }));
  const sky = engine.add(createSky({ stars: quality.stars }));
  engine.add(createOcean({ segments: quality.oceanSegments, moonDir: sky.moonDir }));
  engine.add(createKatanas({ chapterIds }));
  engine.add(createPetals({ count: reducedMotion ? Math.round(quality.petals / 3) : quality.petals }));
  engine.add(createSlashes());

  return engine;
}
