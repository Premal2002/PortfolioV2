/**
 * Copy text to the clipboard.
 *
 * `navigator.clipboard` is the right path but it rejects for reasons that have
 * nothing to do with the user's intent: the document not being focused, a
 * permissions policy, or a non-secure context. Every one of those is recoverable,
 * so this falls back to the legacy `execCommand` route before giving up.
 *
 * Resolves with the method that worked (`"clipboard"` | `"fallback"`), and rejects
 * with a real error if both fail — callers must surface that, not swallow it.
 *
 * @param {string} text
 * @returns {Promise<"clipboard"|"fallback">}
 */
export async function copyText(text) {
  if (typeof text !== "string") {
    throw new TypeError("copyText expects a string");
  }

  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return "clipboard";
    } catch {
      // Fall through to the legacy path — do not surface this as a failure yet.
    }
  }

  const el = document.createElement("textarea");
  el.value = text;
  el.setAttribute("readonly", "");
  el.style.position = "fixed";
  el.style.top = "-9999px";
  el.style.opacity = "0";
  document.body.appendChild(el);

  const selection = document.getSelection();
  const previous = selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : null;

  try {
    el.select();
    el.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy");
    if (!ok) throw new Error("execCommand('copy') returned false");
    return "fallback";
  } finally {
    document.body.removeChild(el);
    if (previous && selection) {
      selection.removeAllRanges();
      selection.addRange(previous);
    }
  }
}
