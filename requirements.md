# Knot.s Company Website — Requirements

## Brand and content

Knot.s is the parent technology company. Mowet and BendSwitch are portfolio brands, not interchangeable names for the company. Mowet is an in-development AI initiative focused on reasoning and deep research; its presentation is text-led, with no product image or external link. Preserve its guiding idea: “Think to thinking, to reasoning, research, unknown to known.” BendSwitch is the network/connectivity brand; its description may mention VPN, WireGuard-based connectivity and DPI-aware routing, but the company homepage is not a download page.

Keep the site's established English content. Existing VPN legal drafts and unsupported service-wide claims must not be presented as Knot.s company policy. Do not show the old VPN screenshot, installer or checksum.

## Navbar and scroll behavior

The navbar is sticky. At the top of the page (`scrollY <= 50px`), its exact centered wordmark is “Knot.s”. When `scrollY > 50px`, animate “not” and “s” inward using opacity and max-width so the same centered wordmark becomes “K.”; compact the navbar height at the same time. Restore the full mark at the top.

## Company palette and hero visual

The Knot.s parent-company interface uses only black, white and neutral gray. The status-board text, including Mowet's research title, is pure white or light gray; do not use the Mowet blue accent inside the board. The BendSwitch scene and shared site components remain monochrome.

Keep the hero intro as a full-width text block: the first sentence is bold and the continuation regular. Immediately below it, use a large, deep-black surface/pool with a subtle grayscale gradient light pool and fine dotted/grid texture. Remove the perspective tunnel artwork and fixed “Inside Knot.s” card.

The homepage ends after the hero, black status pool and a single-line footer; remove the separate “Our brands” and “About Knot.s” sections. Center an editorial dynamic board in the black surface. Rotate among system status/reasoning engine and network layer, Mowet's “Think to thinking, unknown to known” research direction, and BendSwitch low-latency open routing every ten seconds. Between scenes, show rapidly changing random digits across the whole board, then resolve them into the new copy. Label it an editorial rotation, not an actual telemetry feed. Pause its automatic changes when `prefers-reduced-motion: reduce` is active.

Along the pool's lower edge, place a fine-rule-separated live ticker that moves from left to right with concise technical notes: Reasoning AI Systems, Zero-Overhead Network Routing, Independent Research Lab, Open Connectivity Architecture. Use duplicate visual content for a seamless loop but expose the content only once to assistive technology. Disable the ticker movement under reduced motion and show a legible static state.

Preserve keyboard focus, semantic text, the skip link, responsive layout without horizontal overflow at 320–430 px, and reduced-motion support. Temporary random digits must be hidden from assistive technology while real scene copy remains available. The status notes are presentation copy only; do not imply actual backend telemetry.
