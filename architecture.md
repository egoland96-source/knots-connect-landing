# Knot.s Company Website — Architecture and Design

## Architecture

Single-page React / TypeScript / Vite site. Main page: `client/src/pages/Home.tsx`; visual system: `client/src/index.css`. The home page uses inline SVG for its original perspective artwork and does not add dependencies, external image assets, or services. The Cloudflare mirror uses React 18, Vite 6 and Tailwind CSS 3; preserve its package versions, Tailwind 3 directives and `wrangler.toml`.

The VPN-specific draft legal material remains outside company-wide messaging; no old product screenshot, installer, checksum or unsupported policy claim is shown.

## Visual direction: Editorial technology with perspective

Keep the existing restrained type and cool-white company/portfolio areas, but provide a strong visual counterpoint in the hero. The full-bleed visual is a hand-authored SVG perspective tunnel/network in `#0B132B` and deep navy with crisp white geometric lines. Its vanishing point surrounds a centered editorial cover card: “Inside Knot.s — Building reasoning AI & open network architecture” and an Explore anchor to the brand section. It is a visual metaphor, not a dashboard, product screenshot, gradient glow or generic generated illustration.

The company introduction is one full-width text block under the heading; the lead sentence is bold and the following sentence regular. Keep the English brand content and portfolio rows. Mowet is still marked in development; BendSwitch remains editorial, without download CTA.

## Sticky wordmark transition

The navbar stays sticky. Center a single assembled wordmark, not a separate icon beside it. At `scrollY <= 50`, show “Knot.s”. At `scrollY > 50`, transition the middle “not” and final “s” to `opacity: 0` and `max-width: 0`, leaving the original K and period as “K.”; compact navbar height in the same state. A passive scroll listener batched through `requestAnimationFrame` tracks the threshold and restores the full wordmark at the top. The inline spans retain a screen-reader label for Knot.s.

The tunnel may use a slow, very small-scale breathing motion and a subtle moving dash as depth cues, never rapid pulses or flashing. The intro uses a brief staged reveal. All animation respects `prefers-reduced-motion`; motion does not block content. Keep same-page nav, mobile menu, Escape close, keyboard focus, and overflow-free layout at 320–430 px. No dependency is added.
