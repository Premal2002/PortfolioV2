import * as THREE from "three";
import { damp } from "./lib/math";

/**
 * Engine — owns the renderer, camera, clock and frame loop. Knows nothing about
 * swords or oceans: visuals are plugged in as "systems".
 *
 * A system is a plain object:
 *   {
 *     object?:  THREE.Object3D            added to the scene
 *     update?:  (ctx) => void             every frame
 *     resize?:  (ctx) => void             on viewport change
 *     onSlash?: (slash, ctx) => void      when a slash is triggered
 *     dispose?: () => void
 *   }
 *
 * `ctx` is one shared, mutable frame context (time, dt, scroll, pointer, camera…),
 * so systems never allocate per frame and React never re-renders on scroll.
 */
export class Engine {
  constructor(canvas, { quality, reducedMotion = false }) {
    this.quality = quality;
    this.reducedMotion = reducedMotion;
    this.systems = [];
    this.running = false;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: quality.antialias,
      powerPreference: "high-performance",
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.dpr = Math.min(window.devicePixelRatio || 1, quality.maxDpr);
    this.renderer.setPixelRatio(this.dpr);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 600);

    this.ctx = {
      time: 0,
      dt: 0,
      scroll: 0, // fractional chapter index, e.g. 2.4 = 40% from chapter 2 → 3
      scrollVelocity: 0,
      pointer: new THREE.Vector2(), // smoothed, -1..1
      pointerTarget: new THREE.Vector2(),
      shake: 0,
      width: 1,
      height: 1,
      aspect: 1,
      wide: true,
      reducedMotion,
      quality,
      scene: this.scene,
      camera: this.camera,
      renderer: this.renderer,
    };

    this._clock = new THREE.Clock(false);
    this._slowFrames = 0;
    this._lastScroll = 0;

    this._onVisibility = () => (document.hidden ? this.stop() : this.start());
    document.addEventListener("visibilitychange", this._onVisibility);

    this._resizeObserver = new ResizeObserver(() => this.resize());
    this._resizeObserver.observe(canvas.parentElement ?? canvas);
    this.resize();
  }

  add(system) {
    this.systems.push(system);
    if (system.object) this.scene.add(system.object);
    system.resize?.(this.ctx);
    return system;
  }

  setScroll(value) {
    this.ctx.scroll = value;
    if (!this.running) this.renderOnce();
  }

  setPointer(x, y) {
    this.ctx.pointerTarget.set(x, y);
  }

  /** Fire a slash. `x`,`y` in normalised device coords (-1..1). */
  slash(x = 0, y = 0, power = 1) {
    if (this.reducedMotion) return;
    const s = { x, y, power, angle: Math.random() * Math.PI * 2 };
    this.ctx.shake = Math.min(this.ctx.shake + 0.25 * power, 0.6);
    for (const sys of this.systems) sys.onSlash?.(s, this.ctx);
  }

  resize() {
    const el = this.renderer.domElement;
    const w = el.clientWidth || window.innerWidth;
    const h = el.clientHeight || window.innerHeight;
    const ctx = this.ctx;
    ctx.width = w;
    ctx.height = h;
    ctx.aspect = w / h;
    ctx.wide = w >= 900;

    this.renderer.setSize(w, h, false);
    // Portrait phones: widen the lens so the swords still fit.
    this.camera.fov = ctx.aspect < 1 ? 45 + (1 - ctx.aspect) * 28 : 45;
    this.camera.aspect = ctx.aspect;
    this.camera.updateProjectionMatrix();

    for (const sys of this.systems) sys.resize?.(ctx);
    if (!this.running) this.renderOnce();
  }

  start() {
    if (this.running || this.reducedMotion || document.hidden) return;
    this.running = true;
    this._clock.start();
    this.renderer.setAnimationLoop(() => this._frame());
  }

  stop() {
    this.running = false;
    this._clock.stop();
    this.renderer.setAnimationLoop(null);
  }

  /** Reduced motion: one settled frame whenever something changes. */
  renderOnce() {
    const ctx = this.ctx;
    ctx.dt = 1; // large dt = every damped value snaps to its target
    ctx.pointer.copy(ctx.pointerTarget);
    for (const sys of this.systems) sys.update?.(ctx);
    this.renderer.render(this.scene, this.camera);
  }

  _frame() {
    const ctx = this.ctx;
    const dt = Math.min(this._clock.getDelta(), 1 / 20); // clamp tab-switch spikes
    ctx.dt = dt;
    ctx.time += dt;

    ctx.pointer.x = damp(ctx.pointer.x, ctx.pointerTarget.x, 4, dt);
    ctx.pointer.y = damp(ctx.pointer.y, ctx.pointerTarget.y, 4, dt);

    const v = (ctx.scroll - this._lastScroll) / Math.max(dt, 1e-4);
    this._lastScroll = ctx.scroll;
    ctx.scrollVelocity = damp(ctx.scrollVelocity, v, 6, dt);
    ctx.shake = damp(ctx.shake, 0, 6, dt);

    for (const sys of this.systems) sys.update?.(ctx);
    this.renderer.render(this.scene, this.camera);

    this._adapt(dt);
  }

  /** Step DPR down if frames stay slow — keeps scrolling smooth on weak GPUs. */
  _adapt(dt) {
    this._slowFrames = dt > 1 / 45 ? this._slowFrames + 1 : Math.max(0, this._slowFrames - 1);
    if (this._slowFrames > 90 && this.dpr > 0.75) {
      this.dpr = Math.max(0.75, this.dpr - 0.25);
      this.renderer.setPixelRatio(this.dpr);
      this.resize();
      this._slowFrames = 0;
    }
  }

  dispose() {
    this.stop();
    document.removeEventListener("visibilitychange", this._onVisibility);
    this._resizeObserver.disconnect();
    for (const sys of this.systems) sys.dispose?.();
    this.scene.traverse((o) => {
      o.geometry?.dispose?.();
      const m = o.material;
      if (Array.isArray(m)) m.forEach((x) => x.dispose());
      else m?.dispose?.();
    });
    this.renderer.dispose();
  }
}
