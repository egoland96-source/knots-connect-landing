# Knot.s Company Website — Requirements

## Brand and content

Knot.s is the parent technology company. Mowet is its in-development reasoning-AI and deep-research initiative; BendSwitch is its modern network and connectivity brand. Keep the site's established English editorial tone. Do not present sample board copy as live telemetry.

## Page and canvas

The homepage remains concise: sticky Knot.s wordmark, full-width hero introduction, black dot-matrix panel and a single-line footer. Use one visible HTML canvas for the complete panel—grid, story visuals, copy, transition digits, interactive effects and ticker. Do not add HTML labels, video elements or MP4 requirements. Keep the monochrome palette, 5–7.5 CSS-pixel grid, DPR backing resolution capped at 2, centered mobile layout and no horizontal overflow.

## Three-story advertisement cycle

Cycle Mowet → BendSwitch → Knot.s. Each story holds for 5.6 seconds, followed by a soft 1.05-second exit dissolve and 1.25-second center-out wave reveal using the existing 0–9 digits. The outgoing points dissolve in a spatial wave and the incoming scene emerges from those same points; do not cut abruptly between ads.

- **Mowet — “Gürültüden Tek Bir Gerçeğe”:** Open with a field of scattered, moving dots and no copy at first. Sparse random characters appear only along a gentle center-out scan wave or near the pointer, not across the whole board at once. When the pointer/light enters, dots under it pause and align to reveal “Most answers are just noise.” Near the end of the scene, the points converge at center into one soft radial spark and reveal “Mowet. Built to reason, not just reply.”
- **BendSwitch — “Kırılmayan Yol”:** Open with points flowing left-to-right but blocked and collecting at a central dark vertical gap. When the pointer reaches the obstruction, open a light bridge; let the stream bend gracefully around the barrier and continue to the right. Reveal “BendSwitch. When the path blocks, the network bends.”
- **Knot.s — “İki Farklı Dünya, Tek Bir Bağ”:** Animate thought waves on the left and connection paths on the right. When the pointer reaches the center, bring both streams together to form the “K.” seal and reveal “Knot.s — Intelligence needs a path to travel.”

Do not show static brand copy before its story reveal. The stories and copy remain part of the single canvas.

## Interaction and accessibility

Use pointer events for mouse, pen and touch. A soft white/silver spotlight follows the pointer; nearby points brighten and enlarge, then fade as the light recedes. The pointer also drives the story outcomes described above. Pointer-down/touch emits a gentle outward ripple that briefly displaces nearby dots and reveals the current scene's fine geometric lines. Preserve vertical page scrolling on touch.

The active dot-matrix typography is pure white and slightly larger than the passive grid, whose dots are rgba(255,255,255,0.12). The fine-rule ticker stays inside the canvas. Under `prefers-reduced-motion: reduce`, stop automatic scene cycling, decorative motion and ripple expansion; retain a legible static scene and allow stationary interaction feedback. Pause drawing when the document is hidden; cap rendering at 24 fps on narrow screens and 30 fps on wider screens. Give anchors scroll clearance below the sticky header, with a subtle 8px backdrop blur. Preserve keyboard focus, semantic canvas alternatives, the skip link, and overflow-free behavior at 320–430 px. Do not expose temporary random digits to screen readers; identify the current brand and narrative copy accessibly.
