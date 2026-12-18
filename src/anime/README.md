# Anime swordsman experience

A three.js scroll story at `/`. The original site is still at `/classic`.
All copy comes from `src/data/mock.js`. Nothing about the person is hard-coded here.

## Layout

```
anime/
├── AnimePortfolio.jsx      page: wires the scroll, slash input and the scene together
├── config/
│   ├── chapters.js         section order, kanji, titles  ← add or reorder sections here
│   └── theme.js            palette + the three swords    ← restyle here (CSS reads it too)
├── sections/               one component per chapter, plus index.js (id → component)
├── components/             Chapter shell, manga Panel, Nav, Intro curtain, SlashSfx
├── hooks/                  useChapterScroll (scroll → 0..N float), useSlashInput
├── lib/sfx.js              slash sound-effect words
├── styles/anime.css        all styles, scoped under .anime, mobile-first
└── three/                  lazy-loaded chunk: the text paints before three.js loads
    ├── Engine.js           renderer, loop, resize, pause when hidden, adaptive DPR
    ├── createWorld.js      lists the systems that make up the world
    ├── choreography.js     camera + sword key poses for each chapter
    ├── quality.js          device tier: DPR, petal count, ocean detail
    ├── lib/                katana generator, toon/outline materials, math
    └── systems/            sky, ocean, katanas, petals, slashes, cameraRig
```

## Common changes

- **Add a section:** add an entry to `config/chapters.js`, a component in `sections/`
  registered in `sections/index.js`, and optionally a pose in `three/choreography.js`.
  A chapter with no pose uses the hero pose.
- **Move the swords or camera for a chapter:** edit that chapter's entry in `choreography.js`.
  The scene blends between neighbouring poses as you scroll.
- **Change a sword:** edit its entry in `config/theme.js` → `swords`. You can set the colours,
  the guard shape (`round` / `square` / `flower`) and the length.
- **Add a visual effect:** write a system `{ object, update(ctx), onSlash?, resize?, dispose? }`
  in `three/systems/` and `engine.add()` it in `createWorld.js`.

## Performance and accessibility

- three.js loads in its own chunk after the page text. If WebGL is not available, a CSS
  backdrop is shown instead.
- Petals are drawn in one instanced call and animated on the GPU. The ocean, sky and
  slashes are shaders. Nothing is allocated per frame.
- The device tier sets the DPR cap and the amount of detail. If frames run slow, the
  engine lowers the DPR at runtime. Rendering pauses when the tab is hidden.
- With `prefers-reduced-motion`, the loop and the intro are off and slashes are disabled.
  The scene renders one still frame per scroll position.
