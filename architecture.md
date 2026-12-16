# Knot.s Company Website — Architecture and Design

## Architecture

Single-page React / TypeScript / Vite site. Main page: `src/pages/Home.tsx`; visual system: `src/index.css`. The concise page contains a centered sticky wordmark, full-width editorial hero, CSS-built black light-pool board, ticker and one-line footer; the longer brand and company-note sections are removed. The board rotates three editorial notes every 10 seconds. React state scrambles all visible scene copy with random digits, then resolves it into the next note. The implementation adds no dependencies and pauses with reduced motion. Screen readers receive the actual scene copy, not transient digits. The duplicate ticker track is `aria-hidden`.

The Cloudflare mirror uses React 18, Vite 6 and Tailwind CSS 3; preserve its package versions, Tailwind 3 directives and `wrangler.toml`. The VPN-specific legal drafts remain outside company-wide messaging; do not show the old product screenshot, installer, checksum or unverified VPN policies.

## Visual direction: Monochrome company / one product accent

The Knot.s parent-company system is black, white and neutral gray. The status board uses only pure white and light gray text, including the Mowet title; the board has no blue accent.

Maintain the editorial typography and existing page flow. Under the hero title, use one full-width explanatory paragraph with a bold first sentence and regular continuation. The full-width hero visual is a deep-black, shallow-light-pool surface: grayscale radial lighting, fine dotted texture, and a faint geometric grid. It is a quiet dark field, not a perspective tunnel or a boxed “Inside Knot.s” cover.

Center a live-style editorial status panel. Every 10 seconds it changes among the system/reasoning layer, Mowet research direction, and BendSwitch open-routing scenes. Use a rapid random-digit scramble followed by character resolution to the next scene; pause rotation and ticker movement under `prefers-reduced-motion`. A fine divider anchors the lower-edge ticker, whose duplicate content is hidden from assistive technology and whose static reduced-motion state remains readable.

The sticky header centers one assembled `Knot.s` wordmark at `scrollY <= 50`; at `scrollY > 50`, the “not” and “s” spans animate to zero max-width/opacity, leaving “K.” while the header contracts. Preserve visible focus, semantic content, screen-reader text independent of the digit animation, and overflow-free behavior at 320–430 px. Do not add dependencies.
