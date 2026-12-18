/**
 * Manga sound-effect lettering that pops where the user slashed, plus a quick
 * white flash. Items come from lib/sfx.js → makeSfx. Purely decorative, so it is hidden from AT.
 */
export default function SlashSfx({ items }) {
  return (
    <div className="sfx-layer" aria-hidden="true">
      {items.map((s) => (
        <span key={s.id} className="sfx" style={{ left: s.x, top: s.y, "--rot": `${s.rot}deg` }}>
          {s.word}
        </span>
      ))}
      {items.length > 0 && <div key={items[items.length - 1].id} className="sfx-flash" />}
    </div>
  );
}
