# Knot.s Company Website — Architecture and Design

## Architecture

Single-page React 18 / TypeScript / Vite site. Main page: `src/pages/Home.tsx`; visual system: `src/index.css`. The concise page contains a centered sticky wordmark, full-width editorial hero, one black canvas board and a one-line footer. The longer brand and company-note sections are removed.

`src/components/DotMatrixBoard.tsx` draws the complete panel in one HTML canvas: a dense 5–7.5 CSS-pixel grid, the three brand scenes, animated motifs and the lower ticker. The backing store scales with `devicePixelRatio`; a `ResizeObserver` rebuilds the grid when the panel changes size. Each ad stays fully visible for 10 seconds, then its dots dissolve into 0–9 digits; those digits disperse and fade in a center-out reveal of the next scene. Knot.s uses a breathing linked-node network, Mowet an outward spark pulse, and BendSwitch fast left-to-right packet dots. No hidden `<video>` element or MP4 is required.

Pointer events unify mouse, pen and touch. The pointer tracks a soft white/silver radial spotlight that brightens and enlarges nearby dots. Pointer-down or touch adds a short-lived expanding ripple that gently displaces marks. A clipped, temporary geometry layer appears under the light: connected nodes for Knot.s, radial thought lines for Mowet and routed network paths for BendSwitch. Touch behavior preserves vertical page scrolling. With reduced motion, scene changes, ticker/motif movement and ripple expansion stop; the static canvas remains readable and a pressed pointer can still reveal stationary light and geometry.

The Cloudflare mirror uses React 18, Vite 6 and Tailwind CSS 3; preserve its package versions, Tailwind 3 directives and `wrangler.toml`. The VPN-specific legal drafts remain outside company-wide messaging; do not show the old product screenshot, installer, checksum or unverified VPN policies.

## Visual direction

The Knot.s parent-company system is black, white and neutral gray. The canvas has no blue accent. Maintain the editorial typography and full-width bold-first-sentence introduction above the grayscale-lit black panel. The sticky wordmark becomes “K.” when `scrollY > 50px` and restores “Knot.s” at the top. Keep a simple one-line footer.

Preserve visible focus, semantic canvas content, the skip link and overflow-free behavior at 320–430 px. Do not add dependencies.
