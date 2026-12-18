import * as THREE from "three";
import { palette } from "../../config/theme";

/**
 * Cel-shaded night ocean. Waves are displaced on the GPU; lighting is quantised
 * into flat bands, crests get a hard foam line and the moon throws a broken
 * glitter path toward the camera.
 */
export function createOcean({ segments = 120, moonDir }) {
  const geo = new THREE.PlaneGeometry(420, 420, segments, segments);
  geo.rotateX(-Math.PI / 2);

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color(palette.sea) },
      uShallow: { value: new THREE.Color(palette.seaLight) },
      uFoam: { value: new THREE.Color("#d9f2ee") },
      uHorizon: { value: new THREE.Color(palette.dusk) },
      uMoon: { value: new THREE.Color(palette.moon) },
      uMoonDir: { value: moonDir.clone() },
      uChop: { value: 1 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime, uChop;
      varying vec3 vWorld;
      varying vec3 vNormal;
      varying float vCrest;

      // Sum of directional waves → height and analytic normal.
      vec3 wave(vec2 p, vec2 dir, float freq, float amp, float speed, inout vec2 grad) {
        float ph = dot(dir, p) * freq + uTime * speed;
        float h = sin(ph) * amp;
        grad += dir * cos(ph) * amp * freq;
        return vec3(0.0, h, 0.0);
      }

      void main() {
        vec3 p = (modelMatrix * vec4(position, 1.0)).xyz;
        vec2 g = vec2(0.0);
        float h = 0.0;
        h += wave(p.xz, normalize(vec2(1.0, 0.6)), 0.18, 0.32 * uChop, 1.1, g).y;
        h += wave(p.xz, normalize(vec2(-0.7, 1.0)), 0.31, 0.16 * uChop, 1.7, g).y;
        h += wave(p.xz, normalize(vec2(0.2, -1.0)), 0.62, 0.06 * uChop, 2.6, g).y;
        p.y += h;
        vCrest = h;
        vNormal = normalize(vec3(-g.x, 1.0, -g.y));
        vWorld = p;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uDeep, uShallow, uFoam, uHorizon, uMoon, uMoonDir;
      uniform float uTime, uChop;
      varying vec3 vWorld;
      varying vec3 vNormal;
      varying float vCrest;

      void main() {
        // fine ripples only in the fragment shader — they break the big bands
        // up into the short streaks of a painted anime sea
        vec2 q = vWorld.xz;
        vec2 rip = vec2(sin(q.x * 2.3 + uTime * 1.9 + sin(q.y * 1.7)),
                        sin(q.y * 2.9 - uTime * 1.4 + sin(q.x * 1.3)));
        vec3 N = normalize(vNormal + vec3(rip.x, 0.0, rip.y) * 0.18);
        vec3 V = normalize(cameraPosition - vWorld);
        float diff = dot(N, normalize(vec3(-0.3, 0.8, -0.5))) * 0.5 + 0.5;
        diff = floor(diff * 3.0) / 3.0;                  // cel bands
        vec3 col = mix(uDeep, uShallow, diff * 0.35);

        // moon glitter: tight reflection lobe, hard-thresholded into streaks
        vec3 R = reflect(-V, N);
        float spec = pow(max(dot(R, uMoonDir), 0.0), 600.0);
        col += uMoon * step(0.5, spec) * 0.85;

        // thin foam only at the very top of crests, broken by ripples
        float crest = vCrest / max(uChop, 0.001) + rip.x * 0.06;
        col = mix(col, uFoam, step(0.5, crest) * 0.4);

        // distance fog into the horizon colour
        float dist = length(vWorld.xz - cameraPosition.xz);
        float fog = smoothstep(25.0, 190.0, dist);
        col = mix(col, uHorizon, fog);
        gl_FragColor = vec4(col, 1.0);
      }`,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;

  return {
    object: mesh,
    update(ctx) {
      mat.uniforms.uTime.value = ctx.time;
      // Keep the plane under the camera so its edge never shows.
      mesh.position.x = Math.round(ctx.camera.position.x / 10) * 10;
      mesh.position.z = Math.round(ctx.camera.position.z / 10) * 10;
      // Battle chapters churn the sea a little.
      const target = 1 + Math.min(Math.abs(ctx.scrollVelocity) * 0.8, 0.8);
      mat.uniforms.uChop.value += (target - mat.uniforms.uChop.value) * Math.min(ctx.dt * 2, 1);
    },
  };
}
