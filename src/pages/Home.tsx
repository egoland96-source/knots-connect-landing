import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Download,
  Maximize2,
  Menu,
  Network,
  Route,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "lucide-react";

import LegalSection from "@/components/LegalSection";

const SOURCE_REPOSITORY_URL = "https://github.com/egoland96-source/knots-connect-desktop";
const RELEASE_URL = `${SOURCE_REPOSITORY_URL}/releases/tag/v1.3.2`;
const WINDOWS_INSTALLER_URL = `${SOURCE_REPOSITORY_URL}/releases/download/v1.3.2/Knots-Connect-Setup-1.3.2.exe`;
const DPI_SOURCE_URL = `${SOURCE_REPOSITORY_URL}/blob/main/src/privacy/dpi/DPIDomains.ts`;
const TRACKER_SOURCE_URL = `${SOURCE_REPOSITORY_URL}/blob/main/src/privacy/categories/TrackerBlocker.ts`;
const MODES_SOURCE_URL = `${SOURCE_REPOSITORY_URL}/blob/main/src/pages/Dashboard/components/ModeSwitcher.tsx`;
const PRIVACY_SOURCE_URL = `${SOURCE_REPOSITORY_URL}/tree/main/src/privacy`;
const APP_VERSION = "1.3.2";
const INSTALLER_SIZE = "112 MB";
const INSTALLER_SHA256 = "adb80493e05752e5b270ef05d48985ad42faea12142917a86b4c2131645444df";

const features = [
  {
    number: "01",
    icon: Route,
    title: "Keep a route open",
    label: "DPI BYPASS",
    description: "Connection options designed to help keep access available on networks that inspect or restrict traffic.",
    href: DPI_SOURCE_URL,
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Choose what to filter",
    label: "TRACKER FILTERING",
    description: "Optional filters help block third-party tracker requests, with controls inside the desktop client.",
    href: TRACKER_SOURCE_URL,
  },
  {
    number: "03",
    icon: SlidersHorizontal,
    title: "Set your own mode",
    label: "CONNECTION MODES",
    description: "Choose a mode such as Smart Hybrid or Privacy (VPN) to fit the connection you need.",
    href: MODES_SOURCE_URL,
  },
];

function DownloadLink({ secondary = false }: { secondary?: boolean }) {
  return (
    <a
      className={secondary ? "button button--outline" : "button button--primary"}
      href={WINDOWS_INSTALLER_URL}
      aria-label={`Download Knot.s ${APP_VERSION} Windows 64-bit installer, ${INSTALLER_SIZE}`}
    >
      <Download size={16} aria-hidden="true" />
      <span>Download for Windows</span>
      <small>v{APP_VERSION} · x64</small>
    </a>
  );
}

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a className={compact ? "brand brand--compact" : "brand"} href="#top" aria-label="Knot.s home">
      <span className="brand__wordmark">Knot<span>.</span>s</span>
    </a>
  );
}

function StatusCard() {
  const screenshotRef = useRef<HTMLElement>(null);
  const screenshotFrameRef = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const handleScreenshotPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const screenshot = screenshotRef.current;
    if (!screenshot) return;
    const bounds = screenshot.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    if (screenshotFrameRef.current) cancelAnimationFrame(screenshotFrameRef.current);
    screenshotFrameRef.current = requestAnimationFrame(() => {
      screenshot.style.setProperty("--tilt-x", `${(-y * 4.8).toFixed(2)}deg`);
      screenshot.style.setProperty("--tilt-y", `${(x * 5.6).toFixed(2)}deg`);
      screenshot.style.setProperty("--lift-y", "-3px");
      screenshot.classList.add("actual-screen--tracking");
    });
  };

  const resetScreenshotPointer = () => {
    const screenshot = screenshotRef.current;
    if (screenshotFrameRef.current) cancelAnimationFrame(screenshotFrameRef.current);
    screenshotFrameRef.current = null;
    if (!screenshot) return;
    screenshot.style.setProperty("--tilt-x", "0deg");
    screenshot.style.setProperty("--tilt-y", "0deg");
    screenshot.style.setProperty("--lift-y", "0px");
    screenshot.classList.remove("actual-screen--tracking");
  };

  useEffect(() => () => {
    if (screenshotFrameRef.current) cancelAnimationFrame(screenshotFrameRef.current);
  }, []);

  return (
    <div className="product-scene">
      <div className="product-scene__stamp" aria-hidden="true"><span>01</span><span>THE DESKTOP CLIENT</span></div>
      <div className="product-scene__halo" aria-hidden="true" />
      <figure
        className="actual-screen"
        ref={screenshotRef}
        onPointerMove={handleScreenshotPointerMove}
        onPointerLeave={resetScreenshotPointer}
      >
        <button
          className="actual-screen__button"
          type="button"
          onClick={() => dialogRef.current?.showModal()}
          aria-label="Open the Knot.s client screenshot at full size"
        >
          <img
            className="actual-screen__image"
            src="/assets/knots-desktop-ui-public-v2.png"
            alt="The desktop client Overview screen in a disconnected state, showing an Amsterdam location, map, connection settings and a Connect button."
            width={1700}
            height={911}
            loading="eager"
            decoding="async"
          />
          <span className="actual-screen__expand"><Maximize2 size={13} aria-hidden="true" /> Enlarge interface</span>
        </button>
        <figcaption className="actual-screen__caption">
          <span><i aria-hidden="true" /> REAL APP SCREENSHOT</span>
          <span>Disconnected <b>·</b> Amsterdam</span>
        </figcaption>
      </figure>
      <p className="product-scene__caption">A clear view of your connection, before you connect.</p>
      <dialog
        className="actual-screen-dialog"
        ref={dialogRef}
        aria-labelledby="actual-screen-dialog-title"
        onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}
      >
        <div className="actual-screen-dialog__panel">
          <div className="actual-screen-dialog__header">
            <div><strong id="actual-screen-dialog-title">Knot.s · Desktop interface</strong><span>Disconnected · Amsterdam</span></div>
            <button className="actual-screen-dialog__close" type="button" onClick={() => dialogRef.current?.close()} aria-label="Close full-size screenshot"><X size={17} aria-hidden="true" /></button>
          </div>
          <img className="actual-screen-dialog__image" src="/assets/knots-desktop-ui-public-v2.png" alt="Full-size desktop client Overview screenshot in the disconnected state." width={1700} height={911} />
          <p className="actual-screen-dialog__note">Actual app screenshot · Captured in disconnected state</p>
        </div>
      </dialog>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -4% 0px" });
    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
        <div className="site-header__inner">
          <Logo compact />
          <nav id="primary-navigation" className={`site-nav ${menuOpen ? "site-nav--open" : ""}`} aria-label="Main navigation">
            <a href="#features" onClick={closeMenu}>What it does</a>
            <a href="#protocol" onClick={closeMenu}>The client</a>
            <a href="#security" onClick={closeMenu}>Privacy</a>
            <a href="#legal" onClick={closeMenu}>Policies</a>
          </nav>
          <div className="site-header__actions">
            <a className="header-release" href={RELEASE_URL} target="_blank" rel="noreferrer">v{APP_VERSION}</a>
            <a className="header-link" href="#download">Download <ArrowUpRight size={14} aria-hidden="true" /></a>
            <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="primary-navigation">{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-section__inner section-width">
            <div className="hero-copy">
              <p className="eyebrow"><span /> A PRIVATE NETWORK, ON YOUR TERMS</p>
              <h1 id="hero-title">The internet,<br /><em>on your terms.</em></h1>
              <p className="hero-copy__lead">Knot.s brings VPN connectivity, network protection and tracker filtering together in one thoughtful desktop app.</p>
              <div className="hero-actions">
                <DownloadLink />
                <a className="text-link" href="#features">Meet the client <ArrowDownRight size={16} aria-hidden="true" /></a>
              </div>
              <div className="hero-proof"><span className="hero-proof__rule" /><span>Built for Windows</span><span>·</span><span>Version {APP_VERSION}</span><span>·</span><a href={RELEASE_URL} target="_blank" rel="noreferrer">Release details <ArrowUpRight size={12} aria-hidden="true" /></a></div>
            </div>
            <div className="hero-product"><StatusCard /></div>
          </div>
          <div className="hero-foot section-width"><span>01 — A clearer kind of connection</span><a href="#features">Scroll to explore <ChevronDown size={13} aria-hidden="true" /></a></div>
        </section>

        <section className="signal-strip" id="release" aria-label="Release information">
          <div className="section-width signal-strip__inner">
            <div><span>THE LATEST</span><strong>Version {APP_VERSION}</strong><small>Published on GitHub</small></div>
            <div><span>MADE FOR</span><strong>Windows 64-bit</strong><small>Desktop client</small></div>
            <div><span>INSTALLER</span><strong>{INSTALLER_SIZE}</strong><small>SHA-256 available</small></div>
            <a href={RELEASE_URL} target="_blank" rel="noreferrer">See release notes <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </section>

        <section className="story-section section-width" id="features" data-reveal aria-labelledby="features-title">
          <div className="section-intro">
            <p className="section-label">A SMALLER TOOLKIT. MORE CONTROL.</p>
            <h2 id="features-title">Protection that feels<br /><em>straightforward.</em></h2>
            <p>Start with what matters to you. The desktop client keeps its connection modes and privacy controls in one place—and the source is there to inspect.</p>
          </div>
          <div className="feature-list">
            {features.map(({ number, icon: FeatureIcon, title, label, description, href }) => (
              <article className="feature-card" key={number}>
                <div className="feature-card__top"><span>{number}</span><FeatureIcon size={21} strokeWidth={1.5} aria-hidden="true" /></div>
                <p className="feature-card__label">{label}</p>
                <h3>{title}</h3>
                <p className="feature-card__description">{description}</p>
                <a href={href} target="_blank" rel="noreferrer">Explore the source <ArrowUpRight size={13} aria-hidden="true" /></a>
              </article>
            ))}
          </div>
        </section>

        <section className="protocol-section" id="protocol" data-reveal aria-labelledby="protocol-title">
          <div className="section-width protocol-section__inner">
            <div className="protocol-art" role="img" aria-label="Illustration of device traffic taking a selected route through network protection layers">
              <div className="protocol-art__paper"><span className="protocol-art__kicker">A ROUTE YOU CAN UNDERSTAND</span><div className="route-diagram"><span className="route-diagram__line route-diagram__line--one" /><span className="route-diagram__line route-diagram__line--two" /><span className="route-diagram__node route-diagram__node--device"><b>01</b><small>Your device</small></span><span className="route-diagram__node route-diagram__node--filter"><b>02</b><small>Chosen filters</small></span><span className="route-diagram__node route-diagram__node--route"><b>03</b><small>Selected route</small></span></div><div className="protocol-art__footer"><span>NETWORK FLOW</span><span>ILLUSTRATIVE</span></div></div>
            </div>
            <div className="protocol-copy">
              <p className="section-label">ONE DESKTOP CLIENT</p>
              <h2 id="protocol-title">A little more<br /><em>room to choose.</em></h2>
              <p>The client brings its connection modes and privacy controls into one clear interface. Choose a mode to fit the network you’re on, then adjust filters when you need them.</p>
              <ul className="protocol-points">
                <li><span><Route size={17} aria-hidden="true" /></span><div><strong>DPI-bypass options</strong><small>Connection controls for restrictive networks.</small></div></li>
                <li><span><Network size={17} aria-hidden="true" /></span><div><strong>VPN and Smart Hybrid</strong><small>Available connection modes in the client.</small></div></li>
                <li><span><ShieldCheck size={17} aria-hidden="true" /></span><div><strong>Adjustable filters</strong><small>Ads, trackers, malware and phishing categories.</small></div></li>
              </ul>
              <a className="underlined-link" href={MODES_SOURCE_URL} target="_blank" rel="noreferrer">Inspect the client source <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section className="security-section section-width" id="security" data-reveal aria-labelledby="security-title">
          <div className="security-section__copy">
            <p className="section-label">PRIVACY, WITH THE DETAILS IN VIEW</p>
            <h2 id="security-title">See what’s there.<br /><em>Decide what stays.</em></h2>
            <p>The public client source includes category-based ad and tracker filtering. Knot.s puts those choices in the app, so you can review what’s available and set the controls that suit you.</p>
            <a className="underlined-link" href={PRIVACY_SOURCE_URL} target="_blank" rel="noreferrer">Review the privacy-filter source <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
          <div className="security-card">
            <div className="security-card__header"><span>FILTER CONTROLS</span><span className="security-card__status"><i /> USER SELECTABLE</span></div>
            <div className="filter-row"><span className="filter-row__icon"><ShieldCheck size={18} aria-hidden="true" /></span><span><strong>Ads</strong><small>Category filter</small></span><Check size={17} aria-label="Available" /></div>
            <div className="filter-row"><span className="filter-row__icon"><Network size={18} aria-hidden="true" /></span><span><strong>Trackers</strong><small>Category filter</small></span><Check size={17} aria-label="Available" /></div>
            <div className="filter-row"><span className="filter-row__icon"><Route size={18} aria-hidden="true" /></span><span><strong>Malware &amp; phishing</strong><small>Category filters</small></span><Check size={17} aria-label="Available" /></div>
            <p className="security-card__note">Options shown as supported categories—not live network activity.</p>
          </div>
        </section>

        <section className="download-section" id="download" data-reveal aria-labelledby="download-title">
          <div className="section-width download-section__inner">
            <div className="download-section__copy"><p className="section-label">KNOT.S FOR WINDOWS · v{APP_VERSION}</p><h2 id="download-title">Ready when<br /><em>you are.</em></h2><p>Get the Windows 64-bit installer, then verify its SHA-256 against the publisher’s release page.</p><DownloadLink /></div>
            <div className="download-details">
              <div className="download-detail"><span>PLATFORM</span><strong>Windows 64-bit</strong></div>
              <div className="download-detail"><span>VERSION</span><strong>{APP_VERSION}</strong></div>
              <div className="download-detail"><span>FILE SIZE</span><strong>{INSTALLER_SIZE}</strong></div>
              <div className="checksum-panel"><div><span>INSTALLER SHA-256</span><a href={RELEASE_URL} target="_blank" rel="noreferrer">Verify on GitHub <ArrowUpRight size={12} aria-hidden="true" /></a></div><code>{INSTALLER_SHA256}</code></div>
              <p className="release-caveat">Minimum OS version is not specified on the release page. A separate code-signature detail is not listed; use the published checksum to verify the downloaded file.</p>
            </div>
          </div>
        </section>

        <LegalSection />
      </main>

      <footer className="site-footer">
        <div className="section-width site-footer__inner">
          <div className="site-footer__brand"><Logo /><p>Private connection. Clear choices.</p></div>
          <div className="site-footer__meta">
            <span>© 2026 KNOT.S</span>
            <a href={PRIVACY_SOURCE_URL} target="_blank" rel="noreferrer">Privacy-filter source</a>
            <a href={RELEASE_URL} target="_blank" rel="noreferrer">Release notes + SHA-256</a>
            <a href={SOURCE_REPOSITORY_URL} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>
            <a href="#top">Back to top <ArrowUpRight size={13} aria-hidden="true" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
