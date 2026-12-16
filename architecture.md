# Knot.s Company Website — Architecture and Design

## Architecture

Single-page React / TypeScript / Vite site. Main page: `client/src/pages/Home.tsx`; visual system: `client/src/index.css`. The black hero surface uses CSS gradients and CSS grid/dot textures, not a tunnel illustration, raster asset, new library or service. A small React state machine cycles three editorial board notes at 3-second intervals, and CSS animates their short transition. A duplicated ticker track creates continuous left-to-right movement; the duplicate is `aria-hidden` to avoid duplicate screen-reader output.

The Cloudflare mirror uses React 18, Vite 6 and Tailwind CSS 3; preserve its package versions, Tailwind 3 directives and `wrangler.toml`. The VPN-specific legal drafts remain outside company-wide messaging; do not show the old product screenshot, installer, checksum or unverified VPN policies.

## Visual direction: Monochrome company / one product accent

The Knot.s parent-company system is black, white and dark gray. Remove navy/blue from all shared navigation, links, headings, status elements, rules, focus accents and the hero pool. Blue is isolated to Mowet-specific labels and its portfolio row only. BendSwitch and all company/shared components remain monochrome.

Maintain the editorial typography and existing page flow. Under the hero title, use one full-width explanatory paragraph with a bold first sentence and regular continuation. The full-width hero visual is a deep-black, shallow-light-pool surface: grayscale radial lighting, fine dotted texture, and a faint geometric grid. It is a quiet dark field, not a perspective tunnel or a boxed “Inside Knot.s” cover.

Center a live-style editorial status panel. Its copy changes every three seconds through three content states (system/reasoning layer, Mowet research direction, and BendSwitch open routing). Label it as rotating editorial notes, not actual telemetry. Use an opacity/vertical fade when content changes; pause auto-rotation when `prefers-reduced-motion` is set. A fine divider anchors the lower-edge ticker, whose repeated technical phrases glide continuously left-to-right. The duplicate ticker content is hidden from assistive technology; reduced-motion users see a static, readable row.

The sticky header centers one assembled `Knot.s` wordmark at `scrollY <= 50`; at `scrollY > 50`, the “not” and “s” spans animate to zero max-width/opacity, leaving “K.” while the header contracts. The same scroll handler restores the full wordmark at the top. Keep the mobile menu, Escape behavior, visible focus, semantic content, and overflow-free behavior at 320–430 px. Do not add dependencies.
