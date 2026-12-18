import * as THREE from "three";
import { palette } from "../../config/theme";

/**
 * Sword-slash arcs. A small pool of crescent strips lives in camera space; a
 * slash grabs the oldest one, aims it at the tap point and plays a ~0.5s sweep:
 * a white-hot leading edge with a green aura trail that tapers at both ends.
 */
const POOL = 6;
const LIFE = 0.55;

function arcGeometry(segments = 56) {
  const pos = new Float32Array((segments + 1) * 2 * 3);
  const tAttr = new Float32Array((segments + 1) * 2);
  const sAttr = new Float32Array((segments + 1) * 2);
  const idx = [];
  for (let i = 0; i <= segments; i++) {
    for (let j = 0; j < 2; j++) {
      const k = i * 2 + j;
      tAttr[k] = i / segments;
      sAttr[k] = j;
    }
    if (i < segments) {
      const a = i * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); // filled in shader
  g.setAttribute("aT", new THREE.BufferAttribute(tAttr, 1));
  g.setAttribute("aS", new THREE.BufferAttribute(sAttr, 1));
  g.setIndex(idx);
  return g;
}

function slashMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uP: { value: 1 },
      uRadius: { value: 2.4 },
      uWidth: { value: 0.32 },
      uSpread: { value: 2.2 },
      uCore: { value: new THREE.Color("#ffffff") },
      uAura: { value: new THREE.Color(palette.aura) },
    },
    vertexShader: /* glsl */ `
      attribute float aT;
      attribute float aS;
      uniform float uRadius, uWidth, uSpread;
      varying float vT;
      varying float vS;
      void main() {
        vT = aT; vS = aS;
        float a = -uSpread * 0.5 + aT * uSpread;
        float taper = pow(sin(3.14159 * aT), 0.7);
        float r = uRadius + (aS - 0.5) * uWidth * taper;
        vec3 p = vec3(cos(a) * r, sin(a) * r, 0.0);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform float uP;
      uniform vec3 uCore, uAura;
      varying float vT;
      varying float vS;
      void main() {
        float e = 1.0 - pow(1.0 - clamp(uP * 1.6, 0.0, 1.0), 3.0);
        float head = e * 1.15;
        float tail = head - 0.55 - uP * 0.4;
        if (vT > head || vT < tail) discard;
        float along = (vT - tail) / max(head - tail, 1e-3); // 0 tail → 1 head
        float core = smoothstep(0.5, 0.0, abs(vS - 0.5 - 0.18));
        vec3 col = mix(uAura, uCore, core * along);
        float a = along * (1.0 - smoothstep(0.55, 1.0, uP));
        gl_FragColor = vec4(col * a * 1.6, a);
      }`,
  });
}

export function createSlashes() {
  const rig = new THREE.Group(); // mirrors the camera so arcs live in view space
  const geo = arcGeometry();
  const pool = Array.from({ length: POOL }, () => {
    const mesh = new THREE.Mesh(geo, slashMaterial());
    mesh.visible = false;
    mesh.frustumCulled = false;
    mesh.renderOrder = 10;
    rig.add(mesh);
    return { mesh, age: LIFE };
  });
  let next = 0;
  let halfH = 1;
  let halfW = 1;

  return {
    object: rig,
    resize(ctx) {
      // view-space half extents at the slash depth, to map NDC → position
      const depth = 6;
      halfH = Math.tan(THREE.MathUtils.degToRad(ctx.camera.fov / 2)) * depth;
      halfW = halfH * ctx.aspect;
    },
    onSlash(s) {
      const p = pool[next];
      next = (next + 1) % POOL;
      p.age = 0;
      const m = p.mesh;
      m.visible = true;
      // centre the arc so its midpoint passes through the tap point
      const r = 2.2 + Math.random() * 1.4;
      m.material.uniforms.uRadius.value = r;
      m.material.uniforms.uWidth.value = 0.22 + 0.2 * s.power;
      m.rotation.set(0, 0, s.angle);
      const cx = s.x * halfW - Math.cos(s.angle) * r;
      const cy = s.y * halfH - Math.sin(s.angle) * r;
      m.position.set(cx, cy, -6);
      // random flip so slashes cut both ways
      m.scale.set(1, Math.random() > 0.5 ? 1 : -1, 1);
    },
    update(ctx) {
      rig.position.copy(ctx.camera.position);
      rig.quaternion.copy(ctx.camera.quaternion);
      for (const p of pool) {
        if (p.age >= LIFE) continue;
        p.age += ctx.dt;
        p.mesh.material.uniforms.uP.value = Math.min(p.age / LIFE, 1);
        if (p.age >= LIFE) p.mesh.visible = false;
      }
    },
  };
}
