import * as THREE from "three";
import { swords as swordConfig } from "../../config/theme";
import { createKatana } from "../lib/katana";
import { poseFor } from "../choreography";
import { smoothstep } from "../lib/math";

/**
 * The three swords. Each frame: work out the key pose for the chapter on either
 * side of the scroll position, blend them, then ease the real swords toward that
 * blended target. The double smoothing (smoothstep across chapters + exponential
 * follow) is what makes fast flick-scrolling still look deliberate.
 *
 * On a slash, a random sword does a full flourish and the blades flare.
 */
export function createKatanas({ chapterIds }) {
  const root = new THREE.Group();
  const blades = swordConfig.map((cfg, i) => {
    const k = createKatana(cfg, i);
    root.add(k.group);
    return { ...k, flourish: 1, aura: 0.25 };
  });

  // scratch objects — nothing allocated per frame
  const pA = new THREE.Vector3();
  const pB = new THREE.Vector3();
  const qA = new THREE.Quaternion();
  const qB = new THREE.Quaternion();
  const qT = new THREE.Quaternion();
  const qSpin = new THREE.Quaternion();
  const e = new THREE.Euler();
  const zAxis = new THREE.Vector3(0, 0, 1);
  const tilt = new THREE.Euler();
  let first = true;

  function poseInto(pose, k, ctx, outP, outQ) {
    const s = pose.swords[k] ?? pose.swords[0];
    const anchor = ctx.wide ? pose.anchor.wide : pose.anchor.narrow;
    outP.set(s.p[0] + anchor[0], s.p[1] + anchor[1], s.p[2] + anchor[2]);
    let yaw = 0;
    if (pose.orbit) {
      const a = ctx.time * pose.orbit.speed + (k * Math.PI * 2) / 3;
      outP.x += Math.cos(a) * pose.orbit.radius;
      outP.z += Math.sin(a) * pose.orbit.radius;
      yaw = -a;
    }
    outP.y += Math.sin(ctx.time * 1.2 + k * 2.1) * (pose.bob ?? 0.1);
    e.set(s.r[0], s.r[1] + yaw, s.r[2]);
    outQ.setFromEuler(e);
  }

  return {
    object: root,
    onSlash() {
      const b = blades[Math.floor(Math.random() * blades.length)];
      if (b.flourish >= 1) b.flourish = 0;
      blades.forEach((x) => (x.aura = 1.6));
    },
    update(ctx) {
      const n = chapterIds.length;
      const s = THREE.MathUtils.clamp(ctx.scroll, 0, n - 1);
      const i0 = Math.floor(s);
      const i1 = Math.min(i0 + 1, n - 1);
      const f = smoothstep(s - i0);
      const A = poseFor(chapterIds[i0]);
      const B = poseFor(chapterIds[i1]);

      const follow = first ? 1 : 1 - Math.exp(-5 * ctx.dt);
      first = false;

      blades.forEach((b, k) => {
        poseInto(A, k, ctx, pA, qA);
        poseInto(B, k, ctx, pB, qB);
        pA.lerp(pB, f);
        qT.slerpQuaternions(qA, qB, f);

        // flourish: one full cartwheel, ease-out
        if (b.flourish < 1) {
          b.flourish = Math.min(1, b.flourish + ctx.dt * 1.6);
          const eased = 1 - Math.pow(1 - b.flourish, 3);
          qSpin.setFromAxisAngle(zAxis, eased * Math.PI * 2);
          qT.multiply(qSpin);
        }

        b.group.position.lerp(pA, follow);
        b.group.quaternion.slerp(qT, follow);

        b.aura += (0.25 - b.aura) * Math.min(ctx.dt * 2.5, 1);
        b.setAura(b.aura);
        b.update(ctx);
      });

      // whole rack leans toward the pointer
      tilt.set(-ctx.pointer.y * 0.12, ctx.pointer.x * 0.15, 0);
      root.quaternion.setFromEuler(tilt);
    },
  };
}
