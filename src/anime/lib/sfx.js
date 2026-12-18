/** Manga sound-effect words that pop where the user slashes. */
const WORDS = ["ズバッ", "斬!", "シュッ", "ザン"];

export function makeSfx(x, y) {
  return {
    id: `${Date.now()}-${Math.random()}`,
    x,
    y,
    word: WORDS[Math.floor(Math.random() * WORDS.length)],
    rot: Math.round((Math.random() - 0.5) * 30),
  };
}
