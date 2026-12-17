# Knot.s Company Website — Architecture and Design

## Architecture

Single-page React / TypeScript / Vite site. Main view: `client/src/pages/Home.tsx`; visual system: `client/src/index.css`. The concise page contains a centered sticky wordmark, full-width editorial hero, one black canvas board and a one-line footer.

`client/src/components/DotMatrixBoard.tsx` draws the complete panel in one HTML canvas: a dense 5–7.5 CSS-pixel dot grid, interactive story scenes, transitions and ticker. The backing store uses `Math.min(devicePixelRatio, 2)` and a `ResizeObserver` rebuilds it after resizes. Scene order is Mowet → BendSwitch → Knot.s; each holds for 5.6 seconds, then uses a 1.05-second exit dissolve and 1.25-second center-out digit reveal into the next story. Outgoing and incoming points participate in a spatial-wave morph. Mowet begins as chaotic points and sparse scan-wave characters; light aligns points to reveal “Most answers are just noise,” then points converge into a soft radial spark and reveal the Mowet close. BendSwitch begins as a data stream blocked by a central gap; pointer input opens a curved bridge and reveals its resilience line. Knot.s animates thought waves at left and network paths at right; pointer input at center brings them together into a K. seal and reveals its message. No video element or MP4 assets are used.

Pointer events unify mouse, pen and touch. A smoothed white/silver spotlight brightens and enlarges nearby dots, while pointer-down produces a short-lived ripple that displaces them and reveals clipped scene geometry. Touch scrolling remains available vertically. With reduced motion, automatic scene cycling, decorative animation and expanding ripple stop while static interaction feedback remains usable. Drawing pauses in hidden documents and is capped at 24 fps on mobile-sized surfaces and 30 fps on wider layouts. Active typography is pure white and slightly enlarged against a 0.12-alpha passive grid; the center glow uses a soft radial falloff. The sticky header provides scroll-target clearance and an 8px backdrop blur.

The Cloudflare mirror uses React 18, Vite 6 and Tailwind CSS 3; preserve its package versions, Tailwind 3 directives and `wrangler.toml`.

## Visual direction

Knot.s uses only black, white and neutral grays. Maintain the deep-black surface, grayscale radial light pool and fine dot texture. Keep all interaction effects monochrome. Retain the full-width bold-first-sentence hero and simple single-line footer. Canvas accessibility text identifies the current brand and story copy.
