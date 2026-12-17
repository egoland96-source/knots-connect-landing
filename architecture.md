# Knot.s Company Website — Architecture and Design

## Architecture

Single-page React / TypeScript / Vite site. Main page: `src/pages/Home.tsx`; visual system: `src/index.css`. The concise page contains a centered sticky wordmark, full-width editorial hero, one black canvas board and one-line footer; the longer brand and company-note sections are removed. The canvas draws a dense 5–7.5 CSS-pixel dot grid, all scene titles/taglines, animated motifs and the lower ticker. An offscreen text mask samples lettering into grid dots; the backing store scales with `devicePixelRatio` and the grid is rebuilt on resize. Mobile taglines are centered over two balanced dot-matrix rows and use a larger dot font. Each advertisement stays fully visible for 10 seconds; its letters then dissolve into 0–9 digits, which disperse and fade as the next title/tagline reveals from the center outward. Knot.s has a softly breathing linked-node network, Mowet an outward thought/spark pulse, and BendSwitch fast left-to-right packet dots. Active glyph dots are pure white. No HTML status or ticker labels are layered into the panel. Reduced motion freezes the current scene and ticker; the canvas accessibility label identifies the current scene.

The Cloudflare mirror uses React 18, Vite 6 and Tailwind CSS 3; preserve its package versions, Tailwind 3 directives and `wrangler.toml`. The VPN-specific legal drafts remain outside company-wide messaging; do not show the old product screenshot, installer, checksum or unverified VPN policies.

## Visual direction: Monochrome company / one product accent

The Knot.s parent-company system is black, white and neutral gray. The status board uses only pure white and light gray text, including the Mowet title; the board has no blue accent.

Maintain the editorial typography and existing page flow. Under the hero title, use one full-width explanatory paragraph with a bold first sentence and regular continuation. The full-width hero visual is a deep-black, shallow-light-pool surface: grayscale radial lighting, fine dotted texture, and a faint geometric grid. It is a quiet dark field, not a perspective tunnel or a boxed “Inside Knot.s” cover.

The black panel is one canvas, not a set of HTML labels: the regular dot grid forms all brand titles/taglines and the fine-rule lower ticker. Every 10 seconds the scene changes among Knot.s, Mowet and BendSwitch. A full-panel 0–9 storm precedes the outside-in dot resolution that forms the next scene. The DPR-scaled backing store and `ResizeObserver` keep the dot grid crisp and centered as the panel changes size. The ticker scrolls inside the canvas; under `prefers-reduced-motion`, ticker movement, scene rotation and the digit transition stop while the current dot scene remains legible.

The sticky header centers one assembled `Knot.s` wordmark at `scrollY <= 50`; at `scrollY > 50`, the “not” and “s” spans animate to zero max-width/opacity, leaving “K.” while the header contracts. Preserve visible focus, semantic content, screen-reader text independent of the digit animation, and overflow-free behavior at 320–430 px. Do not add dependencies.
