# Knot.s Company Website — Requirements

## Brand and content

Knot.s is the parent technology company. Mowet and BendSwitch are portfolio brands, not interchangeable names for the company. Mowet is an in-development AI initiative focused on reasoning and deep research; its presentation is text-led, with no product image or external link. Preserve its guiding idea: “Think to thinking, to reasoning, research, unknown to known.” BendSwitch is the network/connectivity brand; its description may mention VPN, WireGuard-based connectivity and DPI-aware routing, but the company homepage is not a download page.

Keep the site's established English content. Existing VPN legal drafts and unsupported service-wide claims must not be presented as Knot.s company policy. Do not show the old VPN screenshot, installer or checksum.

## Navbar and scroll behavior

The navbar is sticky. At the top of the page (`scrollY <= 50px`), its exact centered wordmark is “Knot.s”. When `scrollY > 50px`, animate “not” and “s” inward using opacity and max-width so the same centered wordmark becomes “K.”; compact the navbar height at the same time. Restore the full mark at the top.

## Company palette and hero visual

The Knot.s parent-company interface uses only black, white and neutral gray. The status-board text, including Mowet's research title, is pure white or light gray; do not use the Mowet blue accent inside the board. The BendSwitch scene and shared site components remain monochrome.

Keep the hero intro as a full-width text block: the first sentence is bold and the continuation regular. Immediately below it, use a large, deep-black surface/pool with a subtle grayscale gradient light pool and fine dotted/grid texture. Remove the perspective tunnel artwork and fixed “Inside Knot.s” card.

The homepage ends after the hero, black status pool and a single-line footer; remove the separate “Our brands” and “About Knot.s” sections. Use one HTML canvas for the entire black panel: its dense regular dot-matrix grid forms all brand titles and taglines, animated scene motifs and the lower ticker; no HTML text labels are layered inside the panel. Use a tighter 5–7.5 CSS-pixel grid, device-pixel-ratio backing resolution, and pure-white active lettering; keep it centered and contained on mobile. Each advertisement remains fully visible for ten seconds, then transitions rather than cutting: existing letter dots gradually turn into random 0–9 digits and disperse into the dark grid; those digits fade in a wave as the next title and tagline emerge from the center outward. The Knot.s scene reads “KNOT.S” with “SYSTEMS FOR REASONING & CONNECTIVITY” and a softly breathing, linked-node network around it. The Mowet scene reads “MOWET” with “THINK TO THINKING — UNKNOWN TO KNOWN” and an outward-spreading thought/spark pulse above it. The BendSwitch scene reads “BENDSWITCH” with “ZERO-OVERHEAD OPEN NETWORK ROUTING” and fast left-to-right data-packet dots in the background. Keep the board editorial, not live system telemetry. Pause all motion and transitions when `prefers-reduced-motion: reduce` is active.

Along the pool's lower edge, draw a fine-rule-separated ticker as part of the same canvas, moving from left to right with concise technical notes: Reasoning AI Systems, Zero-Overhead Network Routing, Independent Research Lab, Open Connectivity Architecture. On mobile, center each tagline on two balanced dot-matrix rows while retaining its complete wording. Do not add a separate HTML ticker track or duplicate. Under reduced motion, stop ticker movement and show the dot-matrix scene in a legible static state.

Preserve keyboard focus, semantic text alternatives for the canvas, the skip link, responsive layout without horizontal overflow at 320–430 px, and reduced-motion support. Do not expose temporary random digits to screen readers; the canvas accessibility label identifies the current brand scene and tagline. The status notes are presentation copy only; do not imply actual backend telemetry.
