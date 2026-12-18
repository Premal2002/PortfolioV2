import * as THREE from "three";
import { palette } from "../../config/theme";
import { mulberry32 } from "../lib/math";

/**
 * Night sky: gradient dome, twinkling stars, a glowing moon and a band of
 * cel-shaded clouds. Everything is shader-driven; the CPU only advances time.
 */
export function createSky({ stars = 1000 } = {}) {
  const group = new THREE.Group();
  const moonDir = new THREE.Vector3(-0.35, 0.32, -1).normalize();

  // ── Dome ────────────────────────────────────────────────────────────────
  const domeMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTop: { value: new THREE.Color(palette.night) },
      uHorizon: { value: new THREE.Color(palette.dusk) },
      uGlow: { value: new THREE.Color(palette.auraDeep) },
      uMoonDir: { value: moonDir },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uTop, uHorizon, uGlow, uMoonDir;
      varying vec3 vDir;
      void main() {
        float h = clamp(vDir.y, 0.0, 1.0);
        vec3 col = mix(uHorizon, uTop, pow(h, 0.55));
        // faint green aurora hugging the horizon
        col += uGlow * 0.35 * exp(-h * 9.0);
        // moon halo
        float m = max(dot(normalize(vDir), uMoonDir), 0.0);
        col += vec3(1.0, 0.93, 0.78) * pow(m, 60.0) * 0.6;
        // posterise very slightly for an anime-background feel
        col = floor(col * 48.0) / 48.0;
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 16), domeMat);
  group.add(dome);

  // ── Stars ───────────────────────────────────────────────────────────────
  const rand = mulberry32(7);
  const pos = new Float32Array(stars * 3);
  const seed = new Float32Array(stars);
  for (let i = 0; i < stars; i++) {
    const u = rand() * Math.PI * 2;
    const v = 0.06 + rand() * 0.94; // upper hemisphere only
    const r = 280;
    const y = v;
    const s = Math.sqrt(1 - y * y);
    pos.set([Math.cos(u) * s * r, y * r, Math.sin(u) * s * r], i * 3);
    seed[i] = rand();
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  starGeo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  const starMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uScale: { value: 1 } },
    vertexShader: /* glsl */ `
      attribute float aSeed;
      uniform float uTime, uScale;
      varying float vA;
      void main() {
        vA = 0.45 + 0.55 * sin(uTime * (0.6 + aSeed * 2.0) + aSeed * 40.0);
        gl_PointSize = (1.0 + aSeed * 2.2) * uScale;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        gl_FragColor = vec4(vec3(1.0), smoothstep(0.5, 0.0, d) * vA);
      }`,
  });
  group.add(new THREE.Points(starGeo, starMat));

  // ── Moon ────────────────────────────────────────────────────────────────
  const moonMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uColor: { value: new THREE.Color(palette.moon) }, uTime: { value: 0 } },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor; uniform float uTime;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float d = length(p);
        float disc = smoothstep(0.42, 0.40, d);
        // two flat craters, cel style
        float c1 = smoothstep(0.11, 0.10, length(p - vec2(-0.12, 0.1)));
        float c2 = smoothstep(0.07, 0.06, length(p - vec2(0.15, -0.12)));
        vec3 col = uColor * (1.0 - 0.12 * (c1 + c2));
        float glow = pow(max(1.0 - d, 0.0), 3.0) * (0.55 + 0.05 * sin(uTime));
        gl_FragColor = vec4(col * disc + uColor * glow * (1.0 - disc), max(disc, glow));
      }`,
  });
  const moon = new THREE.Mesh(new THREE.PlaneGeometry(70, 70), moonMat);
  moon.position.copy(moonDir).multiplyScalar(250);
  moon.lookAt(0, 0, 0);
  group.add(moon);

  // ── Cloud band ──────────────────────────────────────────────────────────
  const cloudMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uLit: { value: new THREE.Color("#3b5a70") },
      uShade: { value: new THREE.Color("#16283a") },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform float uTime; uniform vec3 uLit, uShade;
      varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), u.x), u.y);
      }
      float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }
      void main() {
        vec2 p = vec2(vUv.x * 6.0 + uTime * 0.01, vUv.y * 2.0);
        float n = fbm(p);
        float band = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.5, vUv.y);
        float a = step(0.52, n * band + 0.2) * band;
        float lit = step(0.62, fbm(p + vec2(0.0, 0.15)) * band + 0.2);
        gl_FragColor = vec4(mix(uShade, uLit, lit), a * 0.9);
      }`,
  });
  const clouds = new THREE.Mesh(new THREE.CylinderGeometry(220, 220, 60, 48, 1, true), cloudMat);
  clouds.position.y = 28;
  group.add(clouds);

  return {
    object: group,
    moonDir,
    resize(ctx) {
      starMat.uniforms.uScale.value = Math.min(ctx.renderer.getPixelRatio(), 2);
    },
    update(ctx) {
      starMat.uniforms.uTime.value = ctx.time;
      moonMat.uniforms.uTime.value = ctx.time;
      cloudMat.uniforms.uTime.value = ctx.time;
      // sky follows the camera so it is always "infinitely" far away
      group.position.copy(ctx.camera.position);
    },
  };
}
