# Knot.s Company Website — Requirements

## Brand and content

Knot.s is the parent technology company. Mowet is its in-development reasoning-AI and deep-research initiative; BendSwitch is its modern network and connectivity brand. Keep the site's established English editorial tone. Do not present sample board copy as live telemetry.

## Page and canvas

The homepage remains concise: sticky Knot.s wordmark, full-width hero introduction, black dot-matrix panel and a single-line footer. Use one visible HTML canvas for the complete panel—grid, story visuals, copy, transition digits, interactive effects and ticker. Do not add HTML labels, video elements or MP4 requirements. Keep the monochrome palette, 5–7.5 CSS-pixel grid, DPR backing resolution capped at 2, centered mobile layout and no horizontal overflow.

## Three-story advertisement cycle

Cycle Mowet → BendSwitch → Knot.s. Each story holds for 5.6 seconds, followed by a soft 1.05-second exit dissolve and 1.25-second center-out wave reveal using the existing 0–9 digits. The outgoing points dissolve in a spatial wave and the incoming scene emerges from those same points; do not cut abruptly between ads. Keep a clear opening, short action and closing beat, with only one dominant visual metaphor per scene.

- **Mowet — “Gürültüden Tek Bir Gerçeğe”:** Open with scattered, moving dots and no brand close. Show the single benefit line “AI that finds signal in deep research.” within the canvas so the purpose is clear without requiring pointer input. Sparse random characters appear only along a gentle scan wave or near the pointer. Light pauses nearby dots to reveal “Most answers are just noise.” Near the end, the points resolve into the existing “Mowet. Built to reason, not just reply.” close, accompanied by one soft, small radial spark that does not obscure the text. Use a shorter two-line equivalent on narrow canvases.
- **BendSwitch — “Kırılmayan Yol”:** Keep the idea to a left-to-right stream, one central dark obstruction and a few restrained lanes. Show “Keeps data moving around network blocks.” within the canvas. Pointer input opens one light bridge; the same bridge also opens automatically during the scene so the result is understandable without interaction. Reveal “BendSwitch. When the path blocks, the network bends.” Keep the path and copy readable; do not layer extra packet fields over the scene. Use a shorter two-line equivalent on narrow canvases.
- **Knot.s — “İki Farklı Dünya, Tek Bir Bağ”:** Use one traveling thought wave on the left and a small set of network paths converging from the right. Show “Connects AI reasoning to open networks.” within the canvas. Pointer input at center accelerates the convergence; otherwise join both streams into the “K.” seal automatically during the scene, then reveal “Knot.s — Intelligence needs a path to travel.”

Each benefit line is part of the dot-matrix canvas, appears with the scene and remains legible without interaction. Preserve the original brand close/reveal copy. Avoid unrelated exit motifs, dense overlays, long static patterns, or shapes that cover words. Keep one low-contrast technical ticker and one fine separator at the board's lower edge.

## Interaction and accessibility

Use pointer events for mouse, pen and touch. A soft white/silver spotlight follows the pointer; nearby points brighten and enlarge, then fade as the light recedes. The pointer also drives the story outcomes described above. Pointer-down/touch emits a gentle outward ripple that briefly displaces nearby dots and reveals at most one subtle geometric cue relevant to the active scene. Preserve vertical page scrolling on touch.

The active dot-matrix typography is pure white and slightly larger than the passive grid, whose dots are rgba(255,255,255,0.12). The ticker stays inside the canvas and remains visually secondary. Under `prefers-reduced-motion: reduce`, stop automatic scene cycling, decorative motion and ripple expansion; retain a legible static scene and allow stationary interaction feedback. Pause drawing when the document is hidden; cap rendering at 24 fps on narrow screens and 30 fps on wider layouts. Give anchors scroll clearance below the sticky header, with a subtle 8px backdrop blur. Preserve keyboard focus, semantic canvas alternatives, the skip link, and overflow-free behavior at 320–430 px. Do not expose temporary random digits to screen readers; identify the current brand, direct benefit and narrative copy accessibly.
