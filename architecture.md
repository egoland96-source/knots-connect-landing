# Knot.s Company & Portfolio Website — Architecture and Design

## Existing architecture

- React 19, TypeScript, Vite, Tailwind CSS 4, and Lucide icons.
- The single-page company site is composed in `client/src/pages/Home.tsx`. The former VPN-specific legal accordion remains available as a component but is intentionally excluded from the Knot.s company homepage because its claims have not been assigned to a portfolio brand or approved as company policy.
- No new runtime service, external application asset, or package dependency is required.

## Visual direction: Connected systems, clear thinking

- **Reference:** Anthropic's public site is used only as inspiration for a clear corporate narrative and considered page pacing. Its visual identity, colors, serif typography, layout, copy, and assets are not copied.
- **Core principles:** company before product; precision without overclaiming; open space and legible hierarchy; purposeful technical detail.
- **Color philosophy:** cool near-white `#F8FAFC` signals openness; deep navy `#182235` anchors trust and focus; clear blue accents suggest exploration and connection; pale blue surfaces help group information without visual heaviness.
- **Layout paradigm:** spacious company hero with a custom abstract systems map; concise focus-area strip; editorial two-card portfolio; a compact approach section; focused closing statement and footer. The cards are designed as two distinct narrative columns rather than a catalog of downloadable products.
- **Signature elements:** intersecting routes and nodes; the Knot.s three-line mark; small blue status signals and technical labels.
- **Interaction philosophy:** straightforward anchor navigation, a compact accessible mobile menu, visible keyboard focus, and subtle hover states. No product preview, tilt interaction, or download interaction remains on the company page.
- **Animation:** CSS-only low-amplitude diagram signals; no content depends on animation. Disable movement under `prefers-reduced-motion`.
- **Typography system:** Inter (with system sans-serif fallbacks) for headings and body; consistent geometric hierarchy and tight display tracking; no serif face or decorative mono display copy.
- **Brand essence:** a technology company exploring intelligent systems and modern connectivity for people interested in what technology can make possible; curious, clear, deliberate.
- **Brand voice:** thoughtful, direct, research-minded, and careful about product readiness. Example lines: “Building for what comes next.” and “Good technology starts with better questions.”
- **Wordmark & logo:** the Knot.s wordmark is rendered in a custom CSS text treatment with a blue full stop; the three short offset strokes form a small connected-systems signature mark.
- **Signature brand color:** deep navy `#182235`, with bright blue `#2563EB` as a secondary signal.

## Portfolio content integrity

- Mowet is stated to be in development and appears as a text-led vision card only, with no application image or external destination.
- BendSwitch is described editorially as Knot.s's network/connectivity brand. Its existing VPN, WireGuard and DPI-aware routing scope is not converted into a download pitch.
- VPN legal drafts, app screenshots, installation details, checksums, and product-source links are excluded from the company-wide narrative.

## Delivery variants

- The attached Manus Webdev app uses React 19 / Vite / Tailwind CSS 4 from `client/`.
- The separate GitHub/Cloudflare working copy uses React 18 / Vite 6 / Tailwind CSS 3 from its repository root. Keep its `wrangler.toml`, dependency versions, and public asset directory conventions intact; do not copy Tailwind 4 directives or Manus-only asset paths into it.
