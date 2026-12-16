import { useEffect, useState } from "react";

type LogoProps = { animated?: boolean };

function Logo({ animated = false }: LogoProps) {
  return (
    <a className="brand" href="#top" aria-label="Knot.s home">
      <svg className={`brand-mark${animated ? " brand-mark--animated" : ""}`} viewBox="0 0 32 32" aria-hidden="true">
        <path className="brand-mark__stroke brand-mark__stem" d="M7 4.5v23" />
        <path className="brand-mark__stroke brand-mark__upper" d="M7.5 16 24 5" />
        <path className="brand-mark__stroke brand-mark__lower" d="m7.5 16 16.5 11" />
        <circle className="brand-mark__dot" cx="27" cy="27" r="2" />
      </svg>
      <span className="brand__wordmark">Knot<span>.</span>s</span>
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    document.documentElement.classList.add("js-motion");
    const revealTargets = document.querySelectorAll<HTMLElement>(".reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      revealTargets.forEach((target) => target.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
      revealTargets.forEach((target) => observer.observe(target));
      return () => {
        window.removeEventListener("keydown", onKeyDown);
        observer.disconnect();
        document.documentElement.classList.remove("js-motion");
      };
    }

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.classList.remove("js-motion");
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="site-header__inner">
          <Logo animated />
          <nav id="primary-navigation" className={`site-nav${menuOpen ? " site-nav--open" : ""}`} aria-label="Main navigation">
            <a href="#company" onClick={closeMenu}>Company</a>
            <a href="#brands" onClick={closeMenu}>Brands</a>
          </nav>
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
              <p>Knot.s is a technology company developing Mowet, an AI initiative focused on reasoning and deep research, and BendSwitch, a network and connectivity brand.</p>
              <a className="text-link" href="#brands">View our brands <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-baseline" aria-hidden="true"><span /></div>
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
          <Logo />
          <span>AI research&nbsp; · &nbsp;Network technology</span>
          <span>© {new Date().getFullYear()} Knot.s</span>
        </div>
      </footer>
    </div>
  );
}
