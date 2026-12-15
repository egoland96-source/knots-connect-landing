import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Menu,
  Network,
  Sparkles,
  X,
} from "lucide-react";

function Logo() {
  return (
    <a className="brand" href="#top" aria-label="Knot.s home">
      <span className="brand__wordmark">Knot<span>.</span>s</span>
    </a>
  );
}

function SystemsMap() {
  return (
    <div className="systems-map" aria-hidden="true">
      <div className="systems-map__grid" />
      <svg className="systems-map__connections" viewBox="0 0 600 500" fill="none" preserveAspectRatio="xMidYMid meet">
        <path d="M300 250C220 204 196 142 134 118" />
        <path d="M300 250C380 296 411 356 475 382" />
        <path d="M300 250C361 190 410 142 474 118" />
        <path d="M300 250C238 310 190 356 126 382" />
        <circle cx="134" cy="118" r="5" />
        <circle cx="475" cy="382" r="5" />
        <circle cx="474" cy="118" r="5" />
        <circle cx="126" cy="382" r="5" />
      </svg>
      <div className="systems-map__orbit systems-map__orbit--outer" />
      <div className="systems-map__orbit systems-map__orbit--inner" />
      <div className="systems-map__core">
        <span className="systems-map__core-mark"><i /><i /><i /></span>
        <span>Knot.s</span>
        <small>TECHNOLOGY, CONNECTED</small>
      </div>
      <div className="systems-map__node systems-map__node--mowet"><span className="systems-map__node-icon systems-map__node-icon--mowet"><BrainCircuit size={16} /></span><span><b>Mowet</b><small>Reasoning &amp; research</small></span></div>
      <div className="systems-map__node systems-map__node--bend"><span className="systems-map__node-icon systems-map__node-icon--bend"><Network size={16} /></span><span><b>BendSwitch</b><small>Networks &amp; connection</small></span></div>
      <div className="systems-map__signal systems-map__signal--one" />
      <div className="systems-map__signal systems-map__signal--two" />
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="site-header__inner">
          <Logo />
          <nav id="primary-navigation" className={`site-nav${menuOpen ? " site-nav--open" : ""}`} aria-label="Main navigation">
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#brands" onClick={closeMenu}>Our brands</a>
            <a href="#approach" onClick={closeMenu}>Our approach</a>
          </nav>
          <div className="site-header__actions">
            <a className="header-link" href="#brands" onClick={closeMenu}>Explore the portfolio <ArrowUpRight size={15} aria-hidden="true" /></a>
            <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="primary-navigation">
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero-section" id="about" aria-labelledby="hero-title">
          <div className="section-width hero-section__inner">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow__line" /> AN INDEPENDENT TECHNOLOGY COMPANY</p>
              <h1 id="hero-title">Building for<br /><span>what comes next.</span></h1>
              <p className="hero-copy__lead">Knot.s develops intelligent systems and modern connectivity technologies—bringing deeper reasoning and a more open internet into view.</p>
              <div className="hero-actions">
                <a className="button button--primary" href="#brands">Explore our brands <ArrowDownRight size={16} aria-hidden="true" /></a>
                <a className="text-link" href="#approach">How we think <ArrowRight size={15} aria-hidden="true" /></a>
              </div>
              <div className="hero-note"><span className="hero-note__dot" /> Independent by design <span className="hero-note__separator">/</span> Curious by nature</div>
            </div>
            <div className="hero-visual"><SystemsMap /><p className="hero-visual__caption"><span>01 / 02</span> Ideas, systems, and the connections between them.</p></div>
          </div>
          <div className="hero-bottom section-width"><span>INTELLIGENCE <i /> CONNECTIVITY <i /> WHAT'S NEXT</span><a href="#brands" aria-label="Scroll to the Knot.s portfolio">Scroll to explore <ArrowDownRight size={14} aria-hidden="true" /></a></div>
        </section>

        <section className="intro-strip" aria-label="Knot.s focus areas">
          <div className="section-width intro-strip__inner">
            <p>One company.<br /><strong>Two areas of exploration.</strong></p>
            <span className="intro-strip__divider" aria-hidden="true" />
            <p><Sparkles size={16} aria-hidden="true" /><span>AI systems<br /><small>Reasoning &amp; research</small></span></p>
            <p><Network size={16} aria-hidden="true" /><span>Network technology<br /><small>Connection &amp; access</small></span></p>
          </div>
        </section>

        <section className="portfolio-section section-width" id="brands" aria-labelledby="brands-title">
          <div className="section-heading">
            <div>
              <p className="section-label">THE KNOT.S PORTFOLIO</p>
              <h2 id="brands-title">Different questions.<br /><span>Shared curiosity.</span></h2>
            </div>
            <p className="section-heading__aside">We build across fields that shape how people think, discover, and connect.</p>
          </div>

          <div className="brand-grid">
            <article className="brand-card brand-card--mowet" aria-labelledby="mowet-title">
              <div className="brand-card__topline"><span className="brand-card__index">01 / ARTIFICIAL INTELLIGENCE</span><span className="status-pill"><i /> IN DEVELOPMENT</span></div>
              <div className="brand-card__identity"><span className="brand-symbol brand-symbol--mowet"><BrainCircuit size={23} strokeWidth={1.65} aria-hidden="true" /></span><span className="brand-name" id="mowet-title">Mowet</span></div>
              <p className="brand-card__headline">Think beyond<br />the known.</p>
              <p className="brand-card__description">Mowet is our AI initiative focused on reasoning and deep research—exploring how thought can lead to clearer answers and new understanding.</p>
              <blockquote className="mowet-motto">“Think to thinking, to reasoning, research, unknown to known.”</blockquote>
              <div className="brand-card__footer"><span>AN IDEA IN PROGRESS</span><span className="brand-card__footer-mark" aria-hidden="true"><i /><i /><i /></span></div>
            </article>

            <article className="brand-card brand-card--bendswitch" aria-labelledby="bendswitch-title">
              <div className="brand-card__topline"><span className="brand-card__index">02 / NETWORK &amp; CONNECTIVITY</span><span className="brand-card__domain">KNOT.S BRAND</span></div>
              <div className="brand-card__identity"><span className="brand-symbol brand-symbol--bend"><Network size={22} strokeWidth={1.65} aria-hidden="true" /></span><span className="brand-name" id="bendswitch-title">BendSwitch</span></div>
              <p className="brand-card__headline">A more open<br />path through the network.</p>
              <p className="brand-card__description">BendSwitch is our network and connectivity brand, focused on VPN, WireGuard-based connections, and DPI-aware routing as part of a broader commitment to a more open internet.</p>
              <div className="network-art" aria-hidden="true">
                <div className="network-art__label"><span>NETWORK PATHS</span><span>ADAPTIVE / OPEN</span></div>
                <svg viewBox="0 0 520 104" fill="none" preserveAspectRatio="none">
                  <path className="network-art__route network-art__route--muted" d="M8 52H96C125 52 121 16 153 16H231C260 16 252 83 287 83H358C387 83 379 52 411 52H512" />
                  <path className="network-art__route network-art__route--active" d="M8 52H96C125 52 121 88 153 88H231C260 88 252 21 287 21H358C387 21 379 52 411 52H512" />
                  <circle cx="8" cy="52" r="4" /><circle cx="153" cy="88" r="4" /><circle cx="287" cy="21" r="4" /><circle cx="512" cy="52" r="4" />
                </svg>
                <div className="network-art__legend"><span><i /> AVAILABLE ROUTE</span><span><i /> SELECTED ROUTE</span></div>
              </div>
              <div className="brand-card__footer"><span>NETWORKS, WITH ROOM TO ADAPT</span><ArrowUpRight size={15} aria-hidden="true" /></div>
            </article>
          </div>
        </section>

        <section className="approach-section" id="approach" aria-labelledby="approach-title">
          <div className="section-width approach-section__inner">
            <div className="approach-section__lead">
              <p className="section-label">OUR APPROACH</p>
              <h2 id="approach-title">Good technology<br />starts with <span>better questions.</span></h2>
            </div>
            <div className="approach-section__copy">
              <p>Knot.s is a technology company working at the intersection of intelligent systems and modern networks. We follow complex questions with patient research, then shape what we learn into focused, useful technology.</p>
              <a className="underlined-link" href="#brands">Explore the Knot.s portfolio <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
            <div className="approach-principles">
              <div><span>01</span><strong>Stay curious</strong><p>Look closely at what is not yet understood.</p></div>
              <div><span>02</span><strong>Think deeply</strong><p>Make room for reasoning, research, and reflection.</p></div>
              <div><span>03</span><strong>Build with intent</strong><p>Turn insight into systems with a clear purpose.</p></div>
            </div>
          </div>
        </section>

        <section className="closing-section" aria-labelledby="closing-title">
          <div className="section-width closing-section__inner">
            <span className="closing-section__mark" aria-hidden="true"><i /><i /><i /></span>
            <p className="section-label">KNOT.S / TECHNOLOGY IN PROGRESS</p>
            <h2 id="closing-title">The next connection<br /><span>begins with a question.</span></h2>
            <a className="button button--light" href="#brands">Meet the brands <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-width site-footer__inner">
          <div className="site-footer__brand"><Logo /><p>Thinking forward. Building with purpose.</p></div>
          <nav className="site-footer__nav" aria-label="Footer navigation"><a href="#about">About</a><a href="#brands">Our brands</a><a href="#approach">Our approach</a></nav>
          <div className="site-footer__meta"><span>© {new Date().getFullYear()} Knot.s</span><a href="#top">Back to top <ArrowUpRight size={13} aria-hidden="true" /></a></div>
        </div>
      </footer>
    </div>
  );
}
