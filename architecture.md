# Knot.s Company Website — Architecture and Design

## Architecture

Single-page React / TypeScript / Vite site. Main view: `client/src/pages/Home.tsx`; visual system: `client/src/index.css`. The concise page contains a centered sticky wordmark, full-width editorial hero, one black canvas board and a one-line footer.

`client/src/components/DotMatrixBoard.tsx` draws the complete panel in one HTML canvas: a dense 5–7.5 CSS-pixel dot grid, interactive story scenes, transitions and ticker. The backing store follows `devicePixelRatio` and a `ResizeObserver` rebuilds it after resizes. Scene order is Mowet → BendSwitch → Knot.s; each gets a 10-second story window, then dissolves through random 0–9 digits and reveals the next story from the center outward. Mowet begins as chaotic points and characters; light aligns points to reveal “Most answers are just noise,” then points converge into a spark and reveal the Mowet close. BendSwitch begins as a data stream blocked by a central gap; pointer input opens a curved bridge and reveals its resilience line. Knot.s animates thought waves at left and network paths at right; pointer input at center brings them together into a K. seal and reveals its message. No video element or MP4 assets are used.

Pointer events unify mouse, pen and touch. A smoothed white/silver spotlight brightens and enlarges nearby dots, while pointer-down produces a short-lived ripple that displaces them and reveals clipped scene geometry. Touch scrolling remains available vertically. With reduced motion, automatic scene cycling, decorative animation and expanding ripple stop while static interaction feedback remains usable.

The Cloudflare mirror uses React 18, Vite 6 and Tailwind CSS 3; preserve its package versions, Tailwind 3 directives and `wrangler.toml`.

## Visual direction

Knot.s uses only black, white and neutral grays. Maintain the deep-black surface, grayscale radial light pool and fine dot texture. Keep all interaction effects monochrome. Retain the full-width bold-first-sentence hero and simple single-line footer. Canvas accessibility text identifies the current brand and story copy.
