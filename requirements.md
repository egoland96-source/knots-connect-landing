# Knot.s Company Website — Requirements

## Brand and page

Knot.s is the parent technology company. Mowet is its in-development reasoning-AI and deep-research initiative; BendSwitch is its modern network and connectivity brand. Keep the established English editorial tone. The homepage remains concise: sticky Knot.s wordmark, full-width hero introduction, one black interactive canvas panel and a single-line footer.

## Canvas and advertising cycle

Use one visible HTML canvas for the complete panel. Keep text and imagery monochrome, centered on mobile, overflow-free from 320–430 px, and cap the backing resolution at `Math.min(devicePixelRatio, 2)`. Do not add video elements or MP4 assets.

Rotate through Mowet → BendSwitch → Knot.s automatically, with a short, steady hold (about 4.2 seconds). Each scene has only its brand name and one concise benefit sentence:

- **Mowet:** “AI that finds signal in deep research.” A light scan/pulse moves through a quiet field of dots.
- **BendSwitch:** “Keeps data moving around network blocks.” One stream bends around one central obstruction.
- **Knot.s:** “Connects AI reasoning to open networks.” Two simple paths meet at one central connection.

Render brand names and benefit copy as crisp, antialiased canvas typography—not as dot-matrix glyphs. Reserve the dot matrix for the low-contrast live background texture and small visual responses such as light, a wave, the BendSwitch bridge, and the Knot.s connection. Avoid slogan stacks, dense overlays, ticker copy, character rain and incidental decorative motifs.

Use a calm transition: briefly fade and slide the outgoing copy and motif while the next scene fades and slides in. Do not use number/digit storms. Preserve a clear scene boundary without a hard cut.

## User controls and accessibility

While automatic rotation is active, tapping/clicking advances to the next scene. A horizontal swipe left advances and a horizontal swipe right goes back. Preserve vertical page scrolling on touch. Support keyboard focus and Left/Right, Enter and Space activation; show a visible focus ring. Add a small, low-contrast “CLICK · SWIPE” hint inside the canvas.

A soft pointer-following light may brighten nearby background dots. Each scene has at most one restrained responsive visual cue: Mowet's pulse, BendSwitch's bridge or Knot.s's connecting line. Pressing the board can briefly reveal a gentle ripple. Keep these effects behind and away from the copy.

Under `prefers-reduced-motion: reduce`, stop automatic rotation and decorative motion, keep one readable scene, and let intentional user navigation change scenes without animation. Pause drawing when the document is hidden; cap drawing at 24 fps on narrow screens and 30 fps on wider screens. Keep the current scene name and sentence in the canvas's accessible label and fallback text.
