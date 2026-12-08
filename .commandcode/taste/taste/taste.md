# Taste
- Prefers sharp, square-edged UI (zero border-radius on buttons, cards, pills, tags) over rounded corners — explicitly asked for a "square theme like Quinn" (the Squarespace template). Confidence: 0.8
- Likes minimalist editorial aesthetics: oversized bold typography, generous whitespace, monochrome neutral palettes (warm cream / near-black) rather than colorful accents — chose the full monochrome re-theme over keeping a colored accent. Confidence: 0.75
- References external designs/templates by name (e.g. Squarespace's "Quinn") as the target look, expecting the agent to research and match them. Confidence: 0.7
- Maintains a personal portfolio website: React (JSX) + Tailwind CSS + shadcn/ui, theming driven by CSS-variable brand tokens (`--brand-*`) with light/dark modes; builds with Vite (`npm run build`) on a Windows machine. Confidence: 0.9
- Gives terse, informal, one-line instructions with typos; comfortable letting the agent investigate the codebase and figure out details. Confidence: 0.7
- Treats his resume (public/Premal_Kadam_Resume.pdf) as the source of truth for portfolio content — e.g. asked featured-work projects to be swapped to match resume entries, and later pasted resume bullets directly to be added. Confidence: 0.7
- Wants the newest project placed first in the Featured Work / projects list when adding entries. Confidence: 0.6
- Supplies final copy inline (e.g. resume bullet points) and expects it used verbatim in the portfolio rather than paraphrased. Confidence: 0.55
- Prefers data-driven, conditionally rendered UI: optional features (e.g. a "Live" project link icon) should be driven by optional fields in the mock.js data file and only render when the data exists; fine with dummy/placeholder links in the data until real ones are available. Confidence: 0.75
