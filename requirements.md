# Knot.s Company Website — Requirements

## Brand and content

Knot.s is the parent technology company. Mowet and BendSwitch are portfolio brands, not interchangeable names for the company. Mowet is an in-development AI initiative focused on reasoning and deep research; its presentation is text-led, with no product image or external link. Preserve its guiding idea: “Think to thinking, to reasoning, research, unknown to known.” BendSwitch is the network/connectivity brand; its description may mention VPN, WireGuard-based connectivity and DPI-aware routing, but the company homepage is not a download page.

Keep the site's established English content. Existing VPN legal drafts and unsupported service-wide claims must not be presented as Knot.s company policy. Do not show the old VPN screenshot, installer or checksum.

## Navbar and scroll behavior

The navbar is sticky. At the top of the page (`scrollY <= 50px`), its exact centered wordmark is “Knot.s”. When `scrollY > 50px`, animate “not” and “s” inward using opacity and max-width so the same centered wordmark becomes “K.”; compact the navbar height at the same time. Restore the full mark at the top.

## Company palette and hero visual

The Knot.s parent-company interface uses only black, white and dark gray. Remove blue and navy accents from the company palette and interaction states. Blue is reserved for Mowet alone; use it only for Mowet-specific labeling or its brand row. The BendSwitch row and all shared site components remain monochrome.

Keep the hero intro as a full-width text block: the first sentence is bold and the continuation regular. Immediately below it, use a large, deep-black surface/pool with a subtle grayscale gradient light pool and fine dotted/grid texture. Remove the perspective tunnel artwork and fixed “Inside Knot.s” card.

Center an editorial dynamic board in the black surface. Rotate among these illustrative notes every three seconds with a soft transition: system status/reasoning engine and network layer; Mowet's “Think to thinking, unknown to known” research direction; BendSwitch low-latency open routing. Label the board as an editorial rotation, not an actual telemetry feed. The board pauses its automatic changes when `prefers-reduced-motion: reduce` is active.

Along the pool's lower edge, place a fine-rule-separated live ticker that moves from left to right with concise technical notes: Reasoning AI Systems, Zero-Overhead Network Routing, Independent Research Lab, Open Connectivity Architecture. Use duplicate visual content for a seamless loop but expose the content only once to assistive technology. Disable the ticker movement under reduced motion and show a legible static state.

Preserve keyboard focus, Escape-close mobile navigation, responsive layout without horizontal overflow at 320–430 px, and reduced-motion support. The status notes are presentation copy only; do not imply actual backend telemetry.
