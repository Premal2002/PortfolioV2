import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { palette } from "../../config/theme";
import { toon, outlineMaterial } from "./materials";

/**
 * Procedural katana. No model files: every part is generated from the sword's
 * config entry (see config/theme.js → swords), so a new blade is one object.
 *
 * Local space: the guard (tsuba) sits at the origin, the blade points +Y and the
 * handle hangs down -Y. Returns { group, update(ctx), setAura(v) }.
 */

const BLADE_W0 = 0.13; // width at the guard
const BLADE_W1 = 0.085; // width near the tip
const CURVE = 0.16; // sori — how far the tip bows back

function bladeShape(L) {
  const s = new THREE.Shape();
  const N = 24;
  const off = (t) => CURVE * t * t;
  const w = (t) => THREE.MathUtils.lerp(BLADE_W0, BLADE_W1, t);
  const tipStart = 0.93;

  s.moveTo(off(0) - w(0) / 2, 0);
  for (let i = 1; i <= N; i++) {
    const t = (i / N) * tipStart;
    s.lineTo(off(t) - w(t) / 2, t * L); // back (mune)
  }
  // kissaki — the tip sweeps from the edge up to a point on the back line
  const tipX = off(1) - w(1) / 2;
  s.quadraticCurveTo(off(1) + w(1) * 0.6, L * 0.985, tipX, L);
  for (let i = N; i >= 0; i--) {
    const t = (i / N) * tipStart;
    s.lineTo(off(t) + w(t) / 2, t * L); // edge (ha)
  }
  return s;
}

function bladeMaterial(cfg, L, phase) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSteel: { value: new THREE.Color(cfg.blade) },
      uAuraColor: { value: new THREE.Color(palette.aura) },
      uAura: { value: 0.25 },
      uLen: { value: L },
      uPhase: { value: phase },
    },
    vertexShader: /* glsl */ `
      varying vec3 vLocal;
      varying vec3 vN;
      varying vec3 vV;
      void main() {
        vLocal = position;
        vec4 world = modelMatrix * vec4(position, 1.0);
        vN = normalize(mat3(modelMatrix) * normal);
        vV = normalize(cameraPosition - world.xyz);
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime, uAura, uLen, uPhase;
      uniform vec3 uSteel, uAuraColor;
      varying vec3 vLocal;
      varying vec3 vN;
      varying vec3 vV;
      void main() {
        float t = clamp(vLocal.y / uLen, 0.0, 1.0);
        float off = ${CURVE.toFixed(3)} * t * t;
        float w = mix(${BLADE_W0.toFixed(3)}, ${BLADE_W1.toFixed(3)}, t);
        float across = (vLocal.x - off) / w + 0.5;      // 0 = back, 1 = edge

        vec3 N = normalize(vN);
        float l = dot(N, normalize(vec3(-0.4, 0.6, 0.7))) * 0.5 + 0.5;
        l = floor(l * 3.0) / 3.0 * 0.6 + 0.4;            // cel bands
        vec3 col = uSteel * l;

        // hamon — the wavy temper line, brighter steel toward the edge
        float hamon = step(0.62 + 0.06 * sin(t * 70.0) + 0.03 * sin(t * 23.0), across);
        col = mix(col, vec3(1.0), hamon * 0.35);

        // travelling glint
        float g = fract(uTime * 0.22 + uPhase) * 1.8 - 0.4;
        col += vec3(1.0) * smoothstep(0.045, 0.0, abs(t - g - (across - 0.5) * 0.2)) * 0.9;

        // aura rim
        float rim = pow(1.0 - max(dot(N, normalize(vV)), 0.0), 2.0);
        col += uAuraColor * rim * uAura;
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
}

function wrapTexture(cfg) {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const g = c.getContext("2d");
  g.fillStyle = cfg.wrap;
  g.fillRect(0, 0, 64, 64);
  g.fillStyle = cfg.handle;
  // diamond windows of the ito (cord) wrap
  g.beginPath();
  g.moveTo(32, 6);
  g.lineTo(58, 32);
  g.lineTo(32, 58);
  g.lineTo(6, 32);
  g.closePath();
  g.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 9);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.NearestFilter;
  return tex;
}

function tsubaGeometry(kind) {
  if (kind === "square") return new THREE.BoxGeometry(0.5, 0.05, 0.42);
  if (kind === "flower") {
    const s = new THREE.Shape();
    const lobes = 4;
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      const r = 0.24 + 0.06 * Math.cos(a * lobes);
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) s.moveTo(x, y);
      else s.lineTo(x, y);
    }
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false });
    g.rotateX(-Math.PI / 2);
    g.translate(0, -0.025, 0);
    return g;
  }
  return new THREE.CylinderGeometry(0.28, 0.28, 0.05, 28);
}

/** Smooth-normal copy of a geometry, used only for the outline shell. */
function smoothForOutline(geo) {
  const g = geo.clone();
  g.deleteAttribute("normal");
  g.deleteAttribute("uv");
  const merged = mergeVertices(g, 1e-3);
  merged.computeVertexNormals();
  return merged;
}

function part(geo, mat, outline = 0.018) {
  const mesh = new THREE.Mesh(geo, mat);
  if (outline > 0) {
    const shell = new THREE.Mesh(smoothForOutline(geo), outlineMaterial(outline));
    mesh.add(shell);
  }
  return mesh;
}

export function createKatana(cfg, index = 0) {
  const L = cfg.length;
  const group = new THREE.Group();
  group.name = `katana-${cfg.id}`;

  // Blade
  const bladeGeo = new THREE.ExtrudeGeometry(bladeShape(L), {
    depth: 0.03,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 1,
    curveSegments: 6,
  });
  bladeGeo.translate(0, 0, -0.015);
  const bladeMat = bladeMaterial(cfg, L, index * 0.33);
  group.add(part(bladeGeo, bladeMat, 0.012));

  // Habaki (blade collar)
  const habaki = part(new THREE.BoxGeometry(0.16, 0.16, 0.075), toon(palette.gold), 0.012);
  habaki.position.y = 0.1;
  group.add(habaki);

  // Tsuba (guard)
  group.add(part(tsubaGeometry(cfg.tsuba), toon(cfg.tsubaColor), 0.015));

  // Tsuka (handle)
  const handleGeo = new THREE.CylinderGeometry(0.068, 0.062, 1.1, 14, 1);
  const handle = part(handleGeo, toon("#ffffff", { map: wrapTexture(cfg) }), 0.016);
  handle.position.y = -0.6;
  handle.scale.z = 0.78;
  group.add(handle);

  // Kashira (pommel)
  const pommel = part(new THREE.CylinderGeometry(0.072, 0.066, 0.08, 14), toon(cfg.tsubaColor), 0.012);
  pommel.position.y = -1.19;
  pommel.scale.z = 0.78;
  group.add(pommel);

  return {
    group,
    blade: bladeMat,
    setAura(v) {
      bladeMat.uniforms.uAura.value = v;
    },
    update(ctx) {
      bladeMat.uniforms.uTime.value = ctx.time;
    },
  };
}
