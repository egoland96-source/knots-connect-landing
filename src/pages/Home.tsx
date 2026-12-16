import { useEffect, useState } from "react";

function Wordmark() {
  return (
    <a className="brand" href="#top" aria-label="Knot.s home">
      <span className="brand__wordmark" aria-hidden="true">
        <span className="brand__initial">K</span><span className="brand__middle">not</span><span className="brand__period">.</span><span className="brand__last">s</span>
      </span>
    </a>
  );
}

function TunnelArtwork() {
  return (
    <svg className="hero-visual__art" viewBox="0 0 1440 580" preserveAspectRatio="xMidYMid slice" role="img" aria-labelledby="tunnel-title tunnel-description">
      <title id="tunnel-title">Knot.s perspective field</title>
      <desc id="tunnel-description">A deep navy geometric tunnel formed by white lines converging into the distance.</desc>
      <defs>
        <radialGradient id="tunnel-ground" cx="50%" cy="49%" r="74%">
          <stop offset="0" stopColor="#18264a" />
          <stop offset="1" stopColor="#0B132B" />
        </radialGradient>
        <linearGradient id="tunnel-edge" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".46" />
          <stop offset=".54" stopColor="#ffffff" stopOpacity=".14" />
          <stop offset="1" stopColor="#ffffff" stopOpacity=".34" />
        </linearGradient>
      </defs>
      <rect width="1440" height="580" fill="url(#tunnel-ground)" />
      <g className="hero-visual__tunnel" fill="none" stroke="url(#tunnel-edge)" strokeWidth="1">
        <path d="M-110-120H1550V700H-110Z" />
        <path d="M55 18H1385L1165 560H275Z" />
        <path d="M205 67H1235L1050 500H390Z" />
        <path d="M355 113H1085L945 440H495Z" />
        <path d="M485 153H955L850 385H590Z" />
        <path d="M590 188H850L785 330H655Z" />
      </g>
      <g className="hero-visual__rays" fill="none" stroke="#ffffff" strokeOpacity=".18" strokeWidth="1">
        <path d="M0 0 640 205M0 145 640 225M0 290 640 245M0 435 640 265M0 580 640 285" />
        <path d="M1440 0 800 205M1440 145 800 225M1440 290 800 245M1440 435 800 265M1440 580 800 285" />
        <path d="M0 0 720 240M250 0 720 240M500 0 720 240M940 0 720 240M1190 0 720 240M1440 0 720 240" />
        <path d="M0 580 720 340M250 580 720 340M500 580 720 340M940 580 720 340M1190 580 720 340M1440 580 720 340" />
      </g>
      <g fill="#f8fafc" fillOpacity=".72">
        <circle cx="55" cy="18" r="2" /><circle cx="1385" cy="18" r="2" />
        <circle cx="275" cy="560" r="2" /><circle cx="1165" cy="560" r="2" />
        <circle cx="355" cy="113" r="1.7" /><circle cx="1085" cy="113" r="1.7" />
        <circle cx="495" cy="440" r="1.7" /><circle cx="945" cy="440" r="1.7" />
      </g>
      <path className="hero-visual__signal" d="M-40 430 640 250 720 240 800 250 1480 430" fill="none" stroke="#f8fafc" strokeWidth="1.4" />
    </svg>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 50);
        frame = 0;
      });
    };
    setIsScrolled(window.scrollY > 50);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className={`site-header${isScrolled ? " site-header--scrolled" : ""}`}>
        <div className="site-header__inner">
          <nav id="primary-navigation" className={`site-nav${menuOpen ? " site-nav--open" : ""}`} aria-label="Main navigation">
            <a href="#company" onClick={closeMenu}>Company</a>
            <a href="#brands" onClick={closeMenu}>Brands</a>
          </nav>
          <Wordmark />
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="primary-navigation">
            <span /><span />
          </button>
        </div>
      </header>

      <main id="main">
        <section className="hero-section" id="company" aria-labelledby="hero-title">
          <div className="section-width hero-section__inner">
            <p className="eyebrow hero-eyebrow">KNOT.S <span>/</span> TECHNOLOGY COMPANY</p>
            <h1 id="hero-title"><span className="hero-title-line">AI research.</span><span className="hero-title-line">Network technology.</span></h1>
            <div className="hero-intro">
              <p><strong>Knot.s is an independent technology company.</strong> We develop Mowet for reasoning AI and deep research, and BendSwitch for open network and connectivity architecture.</p>
            </div>
          </div>
          <div className="hero-visual" aria-label="Inside Knot.s editorial feature">
            <TunnelArtwork />
            <div className="hero-visual__shade" aria-hidden="true" />
            <div className="hero-card">
              <span className="hero-card__eyebrow">KNOT.S <span>—</span> FIELD NOTES 01</span>
              <h2>Inside Knot.s</h2>
              <p>— Building reasoning AI &amp; open network architecture</p>
              <a className="hero-card__link" href="#brands">Explore <span aria-hidden="true">↗</span></a>
            </div>
            <span className="hero-visual__caption" aria-hidden="true">REASONING&nbsp; / &nbsp;NETWORKS&nbsp; / &nbsp;WHAT CONNECTS THEM</span>
          </div>
        </section>

        <section className="brands-section" id="brands" aria-labelledby="brands-title">
          <div className="section-width">
            <div className="brands-heading reveal">
              <h2 id="brands-title">Our brands</h2>
              <p>Two areas of work, under one company.</p>
            </div>

            <article className="brand-row reveal" aria-labelledby="mowet-title">
              <span className="brand-row__number">01</span>
              <div className="brand-row__name"><h3 id="mowet-title">Mowet</h3><span>AI research</span></div>
              <div className="brand-row__copy">
                <p>An AI initiative focused on reasoning and deep research, following an idea: “Think to thinking, to reasoning, research, unknown to known.”</p>
                <span className="brand-row__status">In development</span>
              </div>
            </article>

            <article className="brand-row brand-row--second reveal" aria-labelledby="bendswitch-title">
              <span className="brand-row__number">02</span>
              <div className="brand-row__name"><h3 id="bendswitch-title">BendSwitch</h3><span>Network &amp; connectivity</span></div>
              <div className="brand-row__copy">
                <p>A Knot.s brand working on VPN and WireGuard-based connectivity, as well as DPI-aware routing—with a broader focus on network access and a more open internet.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="company-note" aria-label="About Knot.s">
          <div className="section-width company-note__inner reveal">
            <span className="eyebrow">ABOUT KNOT.S</span>
            <p>We bring distinct technology projects together under one roof: one exploring how systems reason, another focused on how people connect.</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-width site-footer__inner">
          <a className="brand" href="#top" aria-label="Knot.s home"><span className="brand__wordmark"><span className="brand__initial">K</span><span className="brand__middle">not</span><span className="brand__period">.</span><span className="brand__last">s</span></span></a>
          <span>AI research&nbsp; · &nbsp;Network technology</span>
          <span>© {new Date().getFullYear()} Knot.s</span>
        </div>
      </footer>
    </div>
  );
}
