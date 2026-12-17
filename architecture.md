# Knot.s Company Website — Architecture and Design

## Architecture

Single-page React / TypeScript / Vite site. Main view: `client/src/pages/Home.tsx`; visual system: `client/src/index.css`. The concise page contains a centered sticky wordmark, full-width editorial hero, one black canvas board and a one-line footer.

`client/src/components/DotMatrixBoard.tsx` renders the full board in one HTML canvas. Text is ordinary antialiased canvas typography; the regular 5–7.5 CSS-pixel dot grid remains low-contrast background texture. A restrained scene-specific motif supplies motion: a Mowet scan pulse, a BendSwitch stream bending around one obstruction, or a Knot.s line joining two paths. Product copy is one concise benefit sentence per brand, and no text is rendered through dot masks.

Scenes cycle Mowet → BendSwitch → Knot.s on a short hold. Between scenes, the outgoing and incoming copy/motif use a brief fade and small horizontal slide; there is no digit-rain effect. The canvas uses `Math.min(devicePixelRatio, 2)` and a `ResizeObserver` rebuilds it after resizing. Drawing pauses when the document is hidden and runs at up to 24 fps on narrow surfaces and 30 fps on wider layouts.

The pointer light softly affects nearby background dots. Clicking/tapping advances; horizontal swipe left advances and right returns; vertical touch scrolling remains native. Left/Right, Enter and Space also navigate when the canvas has keyboard focus. Reduced-motion mode stops automatic rotation and decorative animation and changes scenes immediately after explicit navigation. The canvas has an accessible label and fallback text, and CSS supplies a visible focus ring.

The Cloudflare mirror uses React 18, Vite 6 and Tailwind CSS 3; preserve its package versions, Tailwind 3 directives and `wrangler.toml`.

## Visual direction

Knot.s uses only black, white and neutral grays. Keep the panel calm and direct: clear sans-serif copy, a restrained live dot texture, and only one small visual metaphor per brand. Maintain the full-width bold-first-sentence hero and simple single-line footer. Do not use video, ticker clutter, dot-matrix typography, or number-rain transitions in the panel.
