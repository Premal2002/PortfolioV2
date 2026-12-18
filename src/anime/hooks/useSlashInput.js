import { useEffect } from "react";

const INTERACTIVE = "a, button, input, textarea, select, summary, label, [data-no-slash]";

/**
 * Tap / click anywhere that isn't a control → slash at that point.
 * Keyboard: press "S" for a slash through the centre of the screen.
 *
 * `onSlash({ x, y, nx, ny })` gets client pixels and NDC (-1..1).
 */
export function useSlashInput(onSlash, enabled = true) {
  useEffect(() => {
    if (!enabled) return undefined;

    const fire = (x, y) => {
      const nx = (x / window.innerWidth) * 2 - 1;
      const ny = -(y / window.innerHeight) * 2 + 1;
      onSlash({ x, y, nx, ny });
    };

    const onDown = (e) => {
      if (e.button !== 0 || e.target.closest?.(INTERACTIVE)) return;
      // do not slash while the user is selecting text
      if (window.getSelection?.().toString()) return;
      fire(e.clientX, e.clientY);
    };

    const onKey = (e) => {
      if (e.key.toLowerCase() !== "s" || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target.closest?.("input, textarea, [contenteditable]")) return;
      fire(window.innerWidth / 2, window.innerHeight / 2);
    };

    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [onSlash, enabled]);
}
