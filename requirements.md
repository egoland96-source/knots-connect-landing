# Knot.s Company Website — Requirements

## Brand and content

Knot.s is the parent technology company. Mowet and BendSwitch are portfolio brands, not interchangeable names for the company. Mowet is an in-development AI initiative focused on reasoning and deep research; its presentation is text-led, with no product image or external link. Preserve its guiding idea: “Think to thinking, to reasoning, research, unknown to known.” BendSwitch is the network/connectivity brand; its description may mention VPN, WireGuard-based connectivity and DPI-aware routing, but the company homepage is not a download page.

Keep the site's established English content. Existing VPN legal drafts and unsupported service-wide claims must not be presented as Knot.s company policy. Do not show the old VPN screenshot, installer or checksum.

## Navbar and scroll behavior

The navbar is sticky. At the top of the page (`scrollY <= 50px`), its exact centered wordmark is “Knot.s”, with no separate K. icon. When `scrollY > 50px`, animate the middle `not` and trailing `s` inward using opacity and max-width so the same centered wordmark becomes “K.”; the blue period remains visible. The navbar height contracts during the same transition. It must expand back to “Knot.s” at the top and remain usable across desktop and mobile.

## Hero and visual direction

Use the existing cool-white `#F8FAFC`, deep navy `#182235` and blue accents in the editorial site. The intro text spans the available content width as one block: its first sentence is bold, the continuation regular. Immediately below it, add a full-width, large SVG/Canvas optical-depth scene in dark night blue `#0B132B` and deep navy, with crisp white lines that converge as a geometric tunnel/network. Center a sharp editorial cover card in its open center with the title “Inside Knot.s — Building reasoning AI & open network architecture” and an “Explore” link to the brand portfolio.

Do not imitate Anthropic's colors, fonts, wordmark, copy or page layout. The motion can be considered and purposeful; preserve accessibility, visible keyboard focus, Escape-close mobile navigation, reduced-motion support, and no horizontal overflow from 320–430 px. The hero scene and text remain usable without motion.
