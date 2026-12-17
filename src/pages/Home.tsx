import { useEffect, useState } from "react";
import DotMatrixBoard from "@/components/DotMatrixBoard";

function Wordmark() {
  return (
    <a className="brand" href="#top" aria-label="Knot.s home">
      <span className="brand__wordmark" aria-hidden="true">
        <span className="brand__initial">K</span><span className="brand__middle">not</span><span className="brand__period">.</span><span className="brand__last">s</span>
      </span>
    </a>
  );
}

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 50);
        frame = 0;
      });
    };
    setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className={`site-header${isScrolled ? " site-header--scrolled" : ""}`}>
        <div className="site-header__inner"><Wordmark /></div>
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
          <section className="hero-visual" aria-label="Interactive dot-matrix advertising canvas for Knot.s, Mowet and BendSwitch">
            <DotMatrixBoard />
          </section>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-width site-footer__inner">
          <span>© {new Date().getFullYear()} Knot.s · AI research &amp; network technology</span>
        </div>
      </footer>
    </div>
  );
}
