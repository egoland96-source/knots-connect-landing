# Knot.s Company Website — Requirements

## Brand and content

Knot.s is the parent technology company. Mowet and BendSwitch are portfolio brands, not interchangeable names for the company. Mowet is an in-development AI initiative focused on reasoning and deep research; its presentation is text-led, with no product image or external link. Preserve its guiding idea: “Think to thinking, to reasoning, research, unknown to known.” BendSwitch is the network/connectivity brand; its description may mention VPN, WireGuard-based connectivity and DPI-aware routing, but the company homepage is not a download page.

Keep the site's established English content. Existing VPN legal drafts and unsupported service-wide claims must not be presented as Knot.s company policy. Do not show the old VPN screenshot, installer or checksum.

## Navbar and scroll behavior

The navbar is sticky. At the top of the page (`scrollY <= 50px`), its exact centered wordmark is “Knot.s”. When `scrollY > 50px`, animate “not” and “s” inward using opacity and max-width so the same centered wordmark becomes “K.”; compact the navbar height at the same time. Restore the full mark at the top.

## Company palette and hero visual

The Knot.s parent-company interface uses only black, white and neutral gray. The status-board text, including Mowet's research title, is pure white or light gray; do not use the Mowet blue accent inside the board. The BendSwitch scene and shared site components remain monochrome.

Keep the hero intro as a full-width text block: the first sentence is bold and the continuation regular. Immediately below it, use a large, deep-black surface/pool with a subtle grayscale gradient light pool and fine dotted/grid texture. Do not add a perspective tunnel or fixed “Inside Knot.s” card.

The homepage ends after the hero, black status pool and a single-line footer. Use one visible HTML canvas for the complete panel: the dot grid, all brand titles/taglines, motifs, ticker, spotlight, ripples and temporary geometry are drawn into that canvas. Do not add HTML text labels over the panel, a hidden `<video>` source or MP4 dependencies. Keep the grid 5–7.5 CSS pixels, scale its backing store with `devicePixelRatio`, and keep the output centered without mobile overflow.

Cycle KNOT.S with “SYSTEMS FOR REASONING & CONNECTIVITY” and a softly breathing linked-node network; MOWET with “THINK TO THINKING — UNKNOWN TO KNOWN” and an outward thought/spark pulse; and BENDSWITCH with “ZERO-OVERHEAD OPEN NETWORK ROUTING” and fast left-to-right data-packet dots. Hold each complete advertisement for 10 seconds, then turn dots into random 0–9 digits that disperse before fading in a center-out reveal of the next scene. Do not cut between ads.

Use pointer events for mouse, pen and touch. Movement over the panel produces a soft white/silver spotlight that enlarges and brightens the dots underneath, then fades when the pointer leaves. Pointer-down/touch creates a gentle outward ripple that temporarily nudges dots and reveals fine clipped scene-specific geometry beneath the spotlight: connected nodes for Knot.s, radial lines for Mowet and routed grid paths for BendSwitch. Keep the interaction local to the pointer and temporary; preserve vertical page scrolling on touch.

Along the pool's lower edge, draw a fine-rule-separated ticker inside the same canvas, moving left to right with concise technical notes: Reasoning AI Systems, Zero-Overhead Network Routing, Independent Research Lab, Open Connectivity Architecture. Under `prefers-reduced-motion: reduce`, stop transitions, ticker/motif movement and expanding ripple motion; retain a legible static scene and allow a stationary spotlight/pressed geometry response.

Preserve keyboard focus, semantic text alternatives for the canvas, the skip link, and responsive layout without horizontal overflow at 320–430 px. Do not expose temporary random digits to screen readers; the canvas accessibility label identifies the current brand scene and tagline. The status notes are presentation copy only; do not imply actual backend telemetry.
