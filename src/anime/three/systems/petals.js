import * as THREE from "three";
import { palette } from "../../config/theme";
import { mulberry32 } from "../lib/math";

/**
 * Sakura petals and leaves drifting on the wind — one instanced draw call.
 *
 * Every petal's position is computed on the GPU from its seed plus a shared
 * drift vector, wrapped inside a box that travels with the camera. The CPU cost
 * is a few uniforms per frame regardless of petal count.
 *
 * Wind strengthens with scroll speed; a slash blows petals outward.
 */
export function createPetals({ count = 600 } = {}) {
  // petal outline: rounded teardrop with a notch
  const s = new THREE.Shape();
  s.moveTo(0, -0.5);
  s.bezierCurveTo(0.45, -0.25, 0.42, 0.35, 0.1, 0.5);
  s.lineTo(0, 0.38);
  s.lineTo(-0.1, 0.5);
  s.bezierCurveTo(-0.42, 0.35, -0.45, -0.25, 0, -0.5);
  const base = new THREE.ShapeGeometry(s, 4);

  const geo = new THREE.InstancedBufferGeometry();
  geo.index = base.index;
  geo.setAttribute("position", base.getAttribute("position"));
  geo.instanceCount = count;

  const rand = mulberry32(42);
  const offsets = new Float32Array(count * 3);
  const seeds = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    offsets.set([rand(), rand(), rand()], i * 3);
    seeds.set([rand(), rand(), rand(), rand()], i * 4);
  }
  geo.setAttribute("aOffset", new THREE.InstancedBufferAttribute(offsets, 3));
  geo.setAttribute("aRand", new THREE.InstancedBufferAttribute(seeds, 4));

  const box = new THREE.Vector3(34, 18, 30);
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uDrift: { value: new THREE.Vector3() },
      uCenter: { value: new THREE.Vector3() },
      uBox: { value: box },
      uBurst: { value: 0 },
      uSakura: { value: new THREE.Color(palette.sakura) },
      uLeaf: { value: new THREE.Color(palette.leaf) },
      uSize: { value: 0.14 },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aOffset;
      attribute vec4 aRand;
      uniform float uTime, uBurst, uSize;
      uniform vec3 uDrift, uCenter, uBox;
      varying float vShade;
      varying float vKind;
      varying float vFade;

      vec3 rotate(vec3 v, vec3 axis, float a) {
        float c = cos(a), s = sin(a);
        return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c);
      }

      void main() {
        float speed = 0.6 + aRand.x * 0.8;
        vec3 p = aOffset * uBox + uDrift * speed;
        p += vec3(sin(uTime * (0.7 + aRand.y) + aRand.z * 12.0),
                  0.0,
                  cos(uTime * (0.5 + aRand.z) + aRand.y * 9.0)) * 0.6;

        vec3 local = mod(p - uCenter, uBox) - uBox * 0.5;
        local += normalize(local + 1e-4) * uBurst * (0.5 + aRand.x);
        vec3 edge = abs(local) / (uBox * 0.5);
        vFade = 1.0 - smoothstep(0.7, 1.0, max(edge.x, max(edge.y, edge.z)));

        vec3 axis = normalize(vec3(aRand.y - 0.5, aRand.z - 0.5, 0.4));
        float ang = uTime * (0.8 + aRand.y * 2.2) + aRand.w * 6.283;
        float size = uSize * (0.6 + aRand.z * 0.8);
        vec3 v = rotate(position * size, axis, ang);
        vShade = abs(rotate(vec3(0.0, 0.0, 1.0), axis, ang).z);
        vKind = step(0.78, aRand.w);

        vec3 world = uCenter + local + v;
        gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uSakura, uLeaf;
      varying float vShade;
      varying float vKind;
      varying float vFade;
      void main() {
        vec3 col = mix(uSakura, uLeaf, vKind);
        col *= 0.55 + 0.45 * step(0.4, vShade);   // two-tone cel shading
        gl_FragColor = vec4(col, 0.92 * vFade);
      }`,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;

  const forward = new THREE.Vector3();
  const wind = new THREE.Vector3(1.2, -0.7, 0.4);

  return {
    object: mesh,
    onSlash(s) {
      mat.uniforms.uBurst.value = 3 * s.power;
    },
    update(ctx) {
      const u = mat.uniforms;
      u.uTime.value = ctx.time;
      // scroll speed gusts the wind (both directions read as "a gust")
      const gust = 1 + Math.min(Math.abs(ctx.scrollVelocity) * 3, 6);
      u.uDrift.value.addScaledVector(wind, ctx.dt * gust);
      u.uBurst.value *= Math.exp(-3 * ctx.dt);

      ctx.camera.getWorldDirection(forward);
      u.uCenter.value.copy(ctx.camera.position).addScaledVector(forward, 10);
    },
  };
}
