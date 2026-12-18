import * as THREE from "three";
import { poseFor } from "../choreography";
import { smoothstep } from "../lib/math";

/**
 * Moves the camera between chapter key poses, adds pointer parallax, a slow
 * handheld drift and slash shake. Phones get pulled back a little so the swords
 * stay framed in portrait.
 */
export function createCameraRig({ chapterIds }) {
  const pos = new THREE.Vector3();
  const look = new THREE.Vector3();
  const tmp = new THREE.Vector3();
  const curLook = new THREE.Vector3();
  let first = true;

  function blend(ctx, outPos, outLook) {
    const n = chapterIds.length;
    const s = THREE.MathUtils.clamp(ctx.scroll, 0, n - 1);
    const i0 = Math.floor(s);
    const i1 = Math.min(i0 + 1, n - 1);
    const f = smoothstep(s - i0);
    const A = poseFor(chapterIds[i0]).camera;
    const B = poseFor(chapterIds[i1]).camera;
    outPos.fromArray(A.pos).lerp(tmp.fromArray(B.pos), f);
    outLook.fromArray(A.look).lerp(tmp.fromArray(B.look), f);
  }

  return {
    update(ctx) {
      const cam = ctx.camera;
      blend(ctx, pos, look);

      if (!ctx.wide) pos.z += 2.5; // pull back for portrait framing

      // parallax + gentle breathing
      pos.x += ctx.pointer.x * 0.8 + Math.sin(ctx.time * 0.3) * 0.15;
      pos.y += ctx.pointer.y * 0.45 + Math.sin(ctx.time * 0.45) * 0.08;

      // slash shake
      if (ctx.shake > 0.001) {
        pos.x += (Math.random() - 0.5) * ctx.shake;
        pos.y += (Math.random() - 0.5) * ctx.shake;
      }

      const k = first ? 1 : 1 - Math.exp(-4 * ctx.dt);
      first = false;
      cam.position.lerp(pos, k);
      curLook.lerp(look, k);
      cam.lookAt(curLook);
    },
  };
}
