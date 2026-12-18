import * as THREE from "three";

/** Three-step ramp for MeshToonMaterial — the hard light bands of cel shading. */
let toonRamp;
export function getToonRamp() {
  if (toonRamp) return toonRamp;
  const data = new Uint8Array([70, 70, 70, 255, 160, 160, 160, 255, 255, 255, 255, 255]);
  toonRamp = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
  toonRamp.minFilter = THREE.NearestFilter;
  toonRamp.magFilter = THREE.NearestFilter;
  toonRamp.generateMipmaps = false;
  toonRamp.needsUpdate = true;
  return toonRamp;
}

export function toon(color, extra = {}) {
  return new THREE.MeshToonMaterial({ color, gradientMap: getToonRamp(), ...extra });
}

/**
 * Inverted-hull outline: the mesh is redrawn slightly inflated along its normals
 * with only back faces visible, which leaves a clean ink line around the
 * silhouette. Cheap (one extra draw per mesh) and needs no post-processing.
 */
const outlineCache = new Map();
export function outlineMaterial(thickness = 0.03, color = "#050507") {
  const key = `${thickness}|${color}`;
  if (outlineCache.has(key)) return outlineCache.get(key);
  const mat = new THREE.ShaderMaterial({
    uniforms: { uThickness: { value: thickness }, uColor: { value: new THREE.Color(color) } },
    vertexShader: /* glsl */ `
      uniform float uThickness;
      void main() {
        vec3 p = position + normal * uThickness;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      void main() { gl_FragColor = vec4(uColor, 1.0); }`,
    side: THREE.BackSide,
  });
  outlineCache.set(key, mat);
  return mat;
}

/** Adds an ink outline to a mesh, as a child so it inherits every transform. */
export function withOutline(mesh, thickness) {
  const line = new THREE.Mesh(mesh.geometry, outlineMaterial(thickness));
  line.renderOrder = -1;
  mesh.add(line);
  return mesh;
}
