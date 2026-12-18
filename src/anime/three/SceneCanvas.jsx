import { useEffect, useRef } from "react";
import { createWorld } from "./createWorld";
import { detectQuality, hasWebGL } from "./quality";

/**
 * Mounts the WebGL world behind the page. Lazy-loaded (see AnimePortfolio), so
 * three.js never blocks the first paint of the text.
 *
 * The engine is handed to the parent through `onReady`; scroll and slash input is
 * pushed to it imperatively, so React does not re-render while the scene animates.
 */
export default function SceneCanvas({ chapterIds, reducedMotion, onReady, onFail }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    if (!hasWebGL()) {
      onFail?.();
      return undefined;
    }

    let engine;
    try {
      engine = createWorld(canvas, { quality: detectQuality(), reducedMotion, chapterIds });
    } catch (err) {
      console.error("[anime] WebGL scene failed to start", err);
      onFail?.();
      return undefined;
    }
    engine.renderOnce();
    engine.start();
    onReady?.(engine);

    const onMove = (e) => {
      engine.setPointer((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      onReady?.(null);
      engine.dispose();
    };
    // chapterIds is static config; reducedMotion changes rebuild the world.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className="anime-canvas" aria-hidden="true" />;
}
