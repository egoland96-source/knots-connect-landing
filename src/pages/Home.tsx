import { useEffect, useState } from "react";

const statusNotes = [
  {
    eyebrow: "SYSTEM STATUS / 01",
    title: "Active",
    detail: "Reasoning Engine & Network Layer",
    category: "system",
  },
  {
    eyebrow: "MOWET RESEARCH / 02",
    title: "Think to thinking",
    detail: "From reasoning to research — unknown to known",
    category: "mowet",
  },
  {
    eyebrow: "BENDSWITCH CORE / 03",
    title: "Open routing",
    detail: "Low-latency network architecture",
    category: "network",
  },
];

const tickerNotes = [
  "Reasoning AI Systems",
  "Zero-Overhead Network Routing",
  "Independent Research Lab",
  "Open Connectivity Architecture",
];

function Wordmark() {
  return (
    <a className="brand" href="#top" aria-label="Knot.s home">
      <span className="brand__wordmark" aria-hidden="true">
        <span className="brand__initial">K</span><span className="brand__middle">not</span><span className="brand__period">.</span><span className="brand__last">s</span>
      </span>
    </a>
  );
}

function StatusBoard() {
  const [activeNote, setActiveNote] = useState(0);
  const note = statusNotes[activeNote];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => {
      setActiveNote((current) => (current + 1) % statusNotes.length);
    }, 3000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="status-board" aria-label="Rotating Knot.s research and network notes">
      <div className="status-board__topline">
        <span className="status-board__eyebrow">KNOT.S / SYSTEM NOTES</span>
        <span className="status-board__cycle"><span className="status-board__pulse" aria-hidden="true" />Editorial rotation · 03 sec</span>
      </div>
      <div className="status-board__content" key={note.eyebrow} data-category={note.category}>
        <p className="status-board__label">{note.eyebrow}</p>
        <h2>{note.title}</h2>
        <p className="status-board__detail">{note.detail}</p>
      </div>
      <div className="status-board__index" aria-hidden="true">
        {statusNotes.map((item, index) => <span className={index === activeNote ? "is-active" : ""} key={item.eyebrow} />)}
      </div>
    </div>
  );
}

function LiveTicker() {
  return (
    <div className="live-ticker" aria-label="Knot.s areas of work">
      <span className="live-ticker__label">IN THE WORKS</span>
      <div className="live-ticker__window">
        <div className="live-ticker__track">
          {[0, 1].map((copy) => (
            <div className="live-ticker__set" aria-hidden={copy === 1} key={copy}>
              {tickerNotes.map((item) => (
                <span className="live-ticker__item" key={`${copy}-${item}`}><i aria-hidden="true" />{item}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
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
          <section className="hero-visual" aria-label="Rotating research and network status notes">
            <div className="hero-visual__pool" aria-hidden="true" />
            <StatusBoard />
            <LiveTicker />
          </section>
        </section>

        <section className="brands-section" id="brands" aria-labelledby="brands-title">
          <div className="section-width">
            <div className="brands-heading reveal">
              <h2 id="brands-title">Our brands</h2>
              <p>Two areas of work, under one company.</p>
            </div>

            <article className="brand-row brand-row--mowet reveal" aria-labelledby="mowet-title">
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
