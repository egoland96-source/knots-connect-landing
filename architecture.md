# Knot.s Company Website — Architecture and Design

## Architecture

The site is a single-page React / TypeScript / Vite experience. Its page is composed in `client/src/pages/Home.tsx`, with custom styles in `client/src/index.css`. No new service, dependency, external image, or AI-generated art is used. The VPN-specific draft legal material is not presented as company policy because it has not been approved for Knot.s as a whole.

The Cloudflare repository copy uses React 18, Vite 6, and Tailwind CSS 3. Preserve its existing dependency versions, `wrangler.toml`, and static asset conventions; use Tailwind 3 directives in its CSS.

## Visual design: Quiet editorial technology, with a signature in motion

Keep the cool white `#F8FAFC`, navy `#182235`, and sparing blue `#315FC4` palette, but avoid the previous abstract node illustration, glow, gradients, animated network signals, icon tiles, status pills, rounded product cards, and dark CTA band. The page should feel composed by a person: direct copy, generous but controlled whitespace, typographic hierarchy, square-cornered content, and thin neutral dividers.

Use Inter and system sans-serif fallbacks, with medium-weight display text and restrained tracking. The hero is a straightforward company statement and one factual paragraph. The portfolio is two full-width editorial rows: brand name, discipline, and plain-language description; only Mowet carries a text status because it is in development. No brand imagery, fake product screens, external destination, or download link is introduced. A compact about note and plain footer complete the flow.

Motion is deliberate and limited. An original `K.` monogram is drawn once with SVG strokes and a small dot arrival beside the Knot.s wordmark; a short two-line hero entrance and a thin blue rule establish opening rhythm. Portfolio and company text reveal softly once upon scrolling into view. Link underlines and one downward arrow shift slightly on hover. Nothing loops, floats, glows, parallax-scrolls, or blocks content. Every effect respects `prefers-reduced-motion`; reveal targets remain visible without JavaScript.

Keep same-page navigation and the accessible mobile menu (Escape closes it). Maintain visible keyboard focus and responsive content flow at 320–430 px. The page requires no animation dependency.
