import { useEffect, useState } from "react";

type BoardPhase = "idle" | "scramble" | "resolve";

const statusNotes = [
  {
    eyebrow: "KNOT.S SYSTEM / 01",
    title: "Active",
    detail: "Reasoning Engine & Network Layer",
  },
  {
    eyebrow: "MOWET RESEARCH / 02",
    title: "Think to thinking",
    detail: "From reasoning to research — unknown to known",
  },
  {
    eyebrow: "BENDSWITCH CORE / 03",
    title: "Open routing",
    detail: "Low-latency network architecture",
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

function ScrambleText({ text, phase, progress }: { text: string; phase: BoardPhase; progress: number }) {
  const characters = Array.from(text);
  const resolvedCount = phase === "resolve" ? Math.floor(progress * characters.length) : 0;

  return (
    <span className="scramble-text" aria-hidden="true">
      <span aria-hidden="true">
        {characters.map((character, index) => {
          if (character === " ") return <span key={index}>&nbsp;</span>;
          const isResolved = phase === "idle" || (phase === "resolve" && index < resolvedCount);
          return <span key={index}>{isResolved ? character : Math.floor(Math.random() * 10)}</span>;
        })}
      </span>
    </span>
  );
}

function StatusBoard() {
  const [activeNote, setActiveNote] = useState(0);
  const [phase, setPhase] = useState<BoardPhase>("idle");
  const [progress, setProgress] = useState(1);
  const [, setScrambleTick] = useState(0);
  const note = statusNotes[activeNote];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let scrambleInterval = 0;
    let resolveInterval = 0;

    const rotationInterval = window.setInterval(() => {
      setPhase("scramble");
      setProgress(0);
      let elapsed = 0;
      scrambleInterval = window.setInterval(() => {
        elapsed += 50;
        setScrambleTick((tick) => tick + 1);
        if (elapsed >= 500) {
          window.clearInterval(scrambleInterval);
          setActiveNote((current) => (current + 1) % statusNotes.length);
          setPhase("resolve");
          const startedAt = performance.now();
          resolveInterval = window.setInterval(() => {
            const nextProgress = Math.min(1, (performance.now() - startedAt) / 700);
            setProgress(nextProgress);
            if (nextProgress >= 1) {
              window.clearInterval(resolveInterval);
              setPhase("idle");
            }
          }, 40);
        }
      }, 50);
    }, 10000);

    return () => {
      window.clearInterval(rotationInterval);
      window.clearInterval(scrambleInterval);
      window.clearInterval(resolveInterval);
    };
  }, []);

  return (
    <div className="status-board" aria-label="Rotating Knot.s research and network notes">
      <div className="status-board__topline">
        <span className="status-board__eyebrow">KNOT.S / SYSTEM NOTES</span>
        <span className="status-board__cycle"><span className="status-board__pulse" aria-hidden="true" />Editorial rotation · 10 sec</span>
      </div>
      <div className="status-board__content" data-phase={phase}>
        <p className="status-board__label"><span className="visually-hidden">{note.eyebrow}</span><ScrambleText text={note.eyebrow} phase={phase} progress={progress} /></p>
        <h2><span className="visually-hidden">{note.title}</span><ScrambleText text={note.title} phase={phase} progress={progress} /></h2>
        <p className="status-board__detail"><span className="visually-hidden">{note.detail}</span><ScrambleText text={note.detail} phase={phase} progress={progress} /></p>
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
          <section className="hero-visual" aria-label="Rotating research and network status notes">
            <div className="hero-visual__pool" aria-hidden="true" />
            <StatusBoard />
            <LiveTicker />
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
