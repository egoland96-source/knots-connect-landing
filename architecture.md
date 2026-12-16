# Knot.s Company Website — Architecture and Design

## Architecture

The site is a single-page React 19 / TypeScript / Vite experience, composed in `client/src/pages/Home.tsx`, with custom CSS in `client/src/index.css` and Lucide not required by the current page. No new service, dependency, product screenshot, or AI-generated art is used. The VPN-specific `LegalSection` component remains outside the company-wide homepage because its draft claims have not been assigned or approved for the full company.

The Cloudflare repository copy uses React 18, Vite 6, and Tailwind CSS 3. Preserve its existing dependency versions, `wrangler.toml`, and static asset conventions; translate only the Tailwind directives when keeping the two copies aligned.

## Visual design: Quiet editorial technology

Keep the cool white `#F8FAFC`, navy `#182235`, and sparing blue `#315FC4` palette, but remove the previous abstract node illustration, glow, gradients, animated signals, icon tiles, status pills, rounded product cards, and dark CTA band. The page should feel composed by a person: direct copy, generous but controlled whitespace, a clear typographic hierarchy, square-cornered content, and thin neutral dividers.

Use Inter and system sans-serif fallbacks, with medium-weight display text and restrained tracking. The hero is a straightforward company statement and one factual paragraph. The portfolio is two full-width editorial rows: brand name, discipline, and plain-language description; only Mowet carries a text status because it is in development. No brand imagery, fake product screens, external destination, or download link is introduced. A compact about note and plain footer complete the flow.

Interactions are limited to same-page navigation and an accessible mobile menu. No decorative animation is needed; honor reduced motion. Maintain keyboard focus and responsive content flow at 320–430 px.
