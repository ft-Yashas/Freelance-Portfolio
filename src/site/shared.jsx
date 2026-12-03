import { useState, useEffect, useRef, useMemo, Fragment } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { NAV, SERVICES, SOLUTIONS, INDUSTRIES, CASE_STUDIES, GUIDES, LOCAL_PAGES, BLOGS, WA_URL, EMAIL, PHONE, INSTA } from "./data";

/* ══════════════════ THEME ══════════════════ */
// Colours are CSS variables (defined in index.css for light and dark), so switching theme is just
// toggling <html data-theme>. No React re-render, and no hydration mismatch with the prerendered HTML.
// eslint-disable-next-line no-unused-vars
export function getTheme(_dark) {
  return {
    bg: "var(--bg)",
    bg2: "var(--bg2)",
    tx: "var(--tx)",
    txM: "var(--txM)",
    txF: "var(--txF)",
    ac: "var(--ac)",
    acS: "var(--acS)",
    acSB: "var(--acSB)",
    brd: "var(--brd)",
    navBg: "var(--navBg)",
  };
}

export function toggleTheme() {
  const root = document.documentElement;
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  if (next === "dark") root.setAttribute("data-theme", "dark");
  else root.removeAttribute("data-theme");
  try { localStorage.setItem("theme", next); } catch { /* storage blocked: theme still switches for this visit */ }
}

/* Two logo files: logo.svg has white "Lab" text (dark mode), logo-dark.svg has dark text (light mode). */
export function Logo({ height, alt = "Decypher Lab" }) {
  return (
    <>
      <img className="light-only" src="/logo-dark.svg" alt={alt} width={Math.round(height * 3.106)} height={height} style={{ height, width: "auto", objectFit: "contain" }} />
      <img className="dark-only" src="/logo.svg" alt={alt} width={Math.round(height * 3.106)} height={height} style={{ height, width: "auto", objectFit: "contain" }} />
    </>
  );
}

export function ThemeToggle({ t }) {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between light and dark mode"
      title="Light / dark mode"
      style={{
        width: 40, height: 40, borderRadius: 12, cursor: "pointer",
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        background: t.bg2, color: t.tx, border: `1px solid ${t.brd}`, transition: "all 0.3s",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(254,45,45,0.5)"; e.currentTarget.style.color = "#fe2d2d"; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = t.brd; e.currentTarget.style.color = t.tx; }}
    >
      <Moon className="light-only" size={18} strokeWidth={2} aria-hidden />
      <Sun className="dark-only" size={18} strokeWidth={2} aria-hidden />
    </button>
  );
}

/* ══════════════════ ANIMATION PRIMITIVES ══════════════════ */
export function BlurText({ text, delay = 50, animateBy = "words", direction = "top", className = "", style }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const segments = useMemo(
    () => (animateBy === "letters" ? text.split("") : text.split(" ")),
    [text, animateBy]
  );
  return (
    <span ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {segments.map((seg, i) => (
        <Fragment key={i}>
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ filter: "blur(10px)", opacity: 0, y: direction === "top" ? -20 : 20 }}
            animate={inView ? { filter: "blur(0px)", opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * (delay / 1000), ease: "easeOut" }}
          >
            {seg}
            {animateBy === "words" && i < segments.length - 1 ? "\u00A0" : ""}
          </motion.span>
          {/* zero-width ordinary space: invisible, but text extractors that drop &nbsp; still read separate words */}
          {animateBy === "words" && i < segments.length - 1 ? <span style={{ fontSize: 0 }}> </span> : null}
        </Fragment>
      ))}
    </span>
  );
}

export function FadeIn({ children, delay = 0, dir = "up", className = "", style }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const initMap = {
    up: { opacity: 0, y: 35 },
    down: { opacity: 0, y: -35 },
    left: { opacity: 0, x: 35 },
    right: { opacity: 0, x: -35 },
    scale: { opacity: 0, scale: 0.94, y: 10 },
    none: { opacity: 0 },
  };
  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={initMap[dir] || initMap.up}
      animate={inView ? { opacity: 1, y: 0, x: 0, scale: 1 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ══════════════════ BACKGROUND DECORATIONS ══════════════════ */
export function GridBg({ color }) {
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <pattern id="sitegrid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" style={{ stroke: color }} strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#sitegrid)" />
      </svg>
    </div>
  );
}

export function FloatingOrbs({ dark }) {
  const orbs = useMemo(() => [
    { size: 420, x: "15%", y: "20%", color: dark ? "rgba(254,45,45,0.06)" : "rgba(254,45,45,0.05)", dur: 18, delay: 0 },
    { size: 300, x: "75%", y: "60%", color: dark ? "rgba(254,45,45,0.04)" : "rgba(254,45,45,0.03)", dur: 22, delay: -5 },
    { size: 240, x: "60%", y: "10%", color: dark ? "rgba(254,45,45,0.03)" : "rgba(254,45,45,0.025)", dur: 20, delay: -10 },
  ], [dark]);
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
      {orbs.map((orb, i) => (
        // Outer div holds the centring translate; framer animates only the inner div, so the translate is never lost (that caused a layout shift).
        <div key={i} style={{ position: "absolute", left: orb.x, top: orb.y, width: orb.size, height: orb.size, transform: "translate(-50%, -50%)" }}>
          <motion.div
            style={{
              width: "100%", height: "100%", borderRadius: "50%",
              background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
              filter: "blur(40px)",
            }}
            animate={{ x: [0, 25, -15, 20, 0], y: [0, -18, 22, -12, 0] }}
            transition={{ duration: orb.dur, repeat: Infinity, ease: "easeInOut", delay: orb.delay }}
          />
        </div>
      ))}
    </div>
  );
}

/* ══════════════════ ICONS ══════════════════ */
export function WAIcon({ size = 24 }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

export function IgIcon({ size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width={size} height={size} aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}


/* ══════════════════ LINKS ══════════════════ */
// Real <a href> links so crawlers can follow them. On the home page, in-page hashes scroll smoothly instead of reloading.
export function SiteLink({ href, home, onNavigate, children, ...rest }) {
  const onClick = (e) => {
    if (home && (href === "/" || href.startsWith("/#"))) {
      e.preventDefault();
      onNavigate?.();
      if (href === "/") window.scrollTo({ top: 0, behavior: "smooth" });
      else document.querySelector(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
    } else {
      onNavigate?.();
    }
  };
  return <a href={href} onClick={onClick} {...rest}>{children}</a>;
}

/* ══════════════════ NAVBAR ══════════════════ */
export function Navbar({ t, home = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const fn = (e) => {
      if (menuOpen && !e.target.closest("[data-nav-menu]") && !e.target.closest("[data-nav-btn]")) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, [menuOpen]);

  const hoverOn = (e) => { e.currentTarget.style.color = t.ac; };
  const hoverOff = (e) => { e.currentTarget.style.color = t.txM; };

  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? t.navBg : "transparent",
      backdropFilter: scrolled ? "blur(20px) saturate(1.5)" : "none",
      borderBottom: scrolled ? `1px solid ${t.brd}` : "1px solid transparent",
      transition: "all 0.4s",
    }}>
      <nav aria-label="Main" style={{
        maxWidth: 1200, margin: "0 auto", padding: "0 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between", height: 70,
      }}>
        {/* Hamburger */}
        <div style={{ position: "relative" }}>
          <button
            data-nav-btn
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none", border: "none", cursor: "pointer",
              color: t.txM, padding: 8, display: "flex",
              alignItems: "center", justifyContent: "center",
              transition: "color 0.3s",
            }}
            onMouseEnter={hoverOn}
            onMouseLeave={hoverOff}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={menuOpen ? "x" : "menu"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
                style={{ display: "flex" }}
              >
                {menuOpen ? <X size={28} strokeWidth={2} /> : <Menu size={28} strokeWidth={2} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                data-nav-menu
                initial={{ opacity: 0, y: -8, scaleY: 0.95 }}
                animate={{ opacity: 1, y: 0, scaleY: 1 }}
                exit={{ opacity: 0, y: -8, scaleY: 0.95 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                style={{
                  position: "absolute", top: "100%", left: 0,
                  width: 220, borderRadius: 16, marginTop: 8, marginLeft: 4,
                  padding: "14px 16px",
                  background: t.bg2,
                  border: `1px solid ${t.brd}`,
                  boxShadow: "var(--menu-shadow)",
                  transformOrigin: "top left",
                  zIndex: 200,
                }}
              >
                {NAV.map((item, i) => (
                  <motion.div
                    key={item.h}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <SiteLink
                      href={item.h}
                      home={home}
                      onNavigate={() => setMenuOpen(false)}
                      style={{
                        display: "block", width: "100%", textAlign: "left", textDecoration: "none",
                        fontSize: 17, fontWeight: 700, letterSpacing: "-0.01em",
                        padding: "8px 10px", borderRadius: 8,
                        color: i === 0 ? t.ac : t.tx,
                        fontFamily: "'Sora', 'Sora Fallback', sans-serif",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = t.ac; }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = i === 0 ? t.ac : t.tx; }}
                    >
                      {item.l}
                    </SiteLink>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Logo center */}
        <SiteLink href="/" home={home} aria-label="Decypher Lab home" style={{ textDecoration: "none", display: "flex", alignItems: "center" }}>
          <Logo height={82} />
        </SiteLink>

        {/* Right: desktop nav links */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div className="hidden md:flex items-center gap-5">
            {NAV.filter((n) => n.top).map((item) => (
              <SiteLink
                key={item.h}
                href={item.h}
                home={home}
                style={{
                  color: t.txM, fontSize: 12.5, fontWeight: 500, textDecoration: "none",
                  letterSpacing: "0.06em", fontFamily: "'Sora', 'Sora Fallback', sans-serif",
                  transition: "color 0.25s",
                }}
                onMouseEnter={hoverOn}
                onMouseLeave={hoverOff}
              >
                {item.l}
              </SiteLink>
            ))}
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: t.ac, color: "#fff", padding: "9px 20px",
                borderRadius: 10, fontSize: 13, fontWeight: 700,
                textDecoration: "none", display: "flex", alignItems: "center", gap: 6,
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 28px rgba(254,45,45,0.4)`; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
            >
              Let&apos;s Talk
            </a>
          </div>
          <ThemeToggle t={t} />
        </div>
      </nav>
    </header>
  );
}

/* ══════════════════ CTA ══════════════════ */
export function CTA({ t, home = false }) {
  return (
    <section style={{
      position: "relative", padding: "120px 24px",
      background: "var(--cta-bg)",
      overflow: "hidden",
    }}>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <motion.div
          style={{ position: "absolute", top: "-20%", left: "-10%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(254,45,45,0.06) 0%, transparent 70%)" }}
          animate={{ x: [0, 20, 0], y: [0, -15, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          style={{ position: "absolute", bottom: "-20%", right: "-10%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(254,45,45,0.05) 0%, transparent 70%)" }}
          animate={{ x: [0, -20, 0], y: [0, 12, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <FadeIn>
          <h2 style={{
            fontSize: "clamp(30px, 5vw, 52px)", fontWeight: 800,
            letterSpacing: "-0.035em", marginBottom: 20, lineHeight: 1.12,
          }}>
            <span style={{ color: t.tx }}>Let&apos;s build something that{" "}<br /></span>
            <span style={{ color: t.ac }}>grows your business</span>
          </h2>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p style={{ fontSize: 17, color: t.txM, marginBottom: 42, lineHeight: 1.75 }}>
            Ready to take your business to the next level? We&apos;re one message away.
          </p>
        </FadeIn>
        <FadeIn delay={0.2}>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <SiteLink
              href="/#contact"
              home={home}
              style={{
                background: t.ac, color: "#fff", padding: "15px 34px",
                borderRadius: 12, fontSize: 14.5, fontWeight: 700,
                textDecoration: "none", cursor: "pointer",
                display: "inline-flex", alignItems: "center", gap: 8,
                transition: "all 0.3s", fontFamily: "'Sora', 'Sora Fallback', sans-serif",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 12px 36px rgba(254,45,45,0.4)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
            >
              Contact Us
            </SiteLink>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "transparent", color: t.tx,
                padding: "15px 34px", borderRadius: 12, fontSize: 14.5, fontWeight: 500,
                border: `1.5px solid ${t.brd}`, cursor: "pointer",
                display: "inline-flex", alignItems: "center", gap: 8,
                textDecoration: "none", transition: "all 0.3s", backdropFilter: "blur(8px)",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(254,45,45,0.45)"; e.currentTarget.style.color = t.ac; e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = t.brd; e.currentTarget.style.color = t.tx; e.currentTarget.style.transform = "none"; }}
            >
              <WAIcon size={20} /> WhatsApp Us
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ══════════════════ FOOTER ══════════════════ */
export function Footer({ t, home = false }) {
  const colHead = { fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: t.txM, marginBottom: 16, fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback', monospace" };
  const linkStyle = { display: "block", marginBottom: 12, fontSize: 14, color: t.txM, textDecoration: "none", transition: "color 0.25s", fontFamily: "'Sora', 'Sora Fallback', sans-serif" };
  const hoverOn = (e) => { e.currentTarget.style.color = t.ac; };
  const hoverOff = (e) => { e.currentTarget.style.color = t.txM; };

  return (
    <footer style={{
      position: "relative", padding: "52px 24px 36px",
      background: t.bg2, borderTop: `1px solid ${t.brd}`,
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: 36, marginBottom: 44 }}>
          <div>
            <div style={{ marginBottom: 14 }}>
              <Logo height={62} />
            </div>
            <p style={{ fontSize: 14, color: t.txM, maxWidth: 280, lineHeight: 1.68 }}>
              Building digital systems that help businesses grow. Based in Bangalore.
            </p>
          </div>
          <div style={{ display: "flex", gap: 52, flexWrap: "wrap" }}>
            <nav aria-label="Footer">
              <p style={colHead}>Links</p>
              {NAV.map((l) => (
                <SiteLink key={l.h} href={l.h} home={home} style={linkStyle} onMouseEnter={hoverOn} onMouseLeave={hoverOff}>{l.l}</SiteLink>
              ))}
            </nav>
            <nav aria-label="Services">
              <a href="/services" style={{ ...colHead, display: "block", textDecoration: "none" }}>Services</a>
              {[...SERVICES, ...SOLUTIONS, ...LOCAL_PAGES].map((s) => (
                <a key={s.slug} href={s.path} style={linkStyle} onMouseEnter={hoverOn} onMouseLeave={hoverOff}>{s.name}</a>
              ))}
            </nav>
            <nav aria-label="Industries">
              <a href="/industries" style={{ ...colHead, display: "block", textDecoration: "none" }}>Industries</a>
              {INDUSTRIES.map((s) => (
                <a key={s.slug} href={s.path} style={linkStyle} onMouseEnter={hoverOn} onMouseLeave={hoverOff}>{s.name.replace("Websites for ", "")}</a>
              ))}
            </nav>
            <nav aria-label="Case studies and guides">
              <a href="/case-studies" style={{ ...colHead, display: "block", textDecoration: "none" }}>Case studies</a>
              {CASE_STUDIES.map((s) => (
                <a key={s.slug} href={s.path} style={linkStyle} onMouseEnter={hoverOn} onMouseLeave={hoverOff}>{s.name.replace("Case study: ", "")}</a>
              ))}
              <a href="/blog" style={{ ...colHead, display: "block", textDecoration: "none", marginTop: 24 }}>Blog</a>
              {BLOGS.map((s) => (
                <a key={s.slug} href={s.path} style={linkStyle} onMouseEnter={hoverOn} onMouseLeave={hoverOff}>{s.name}</a>
              ))}
              <a href="/guides" style={{ ...colHead, display: "block", textDecoration: "none", marginTop: 24 }}>Guides</a>
              {GUIDES.map((s) => (
                <a key={s.slug} href={s.path} style={linkStyle} onMouseEnter={hoverOn} onMouseLeave={hoverOff}>{s.name}</a>
              ))}
            </nav>
            <div>
              <p style={colHead}>Connect</p>
              {[
                { label: EMAIL, href: `mailto:${EMAIL}` },
                { label: PHONE, href: `tel:${PHONE.replace(/\s/g, "")}` },
                { label: "Instagram", href: INSTA },
                { label: "WhatsApp", href: WA_URL },
                { label: "Brochure (PDF)", href: "/decypher-lab-brochure.pdf" },
                { label: "Contact page", href: "/contact" },
                { label: "Privacy Policy", href: "/privacy" },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") || c.href.endsWith(".pdf") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  style={linkStyle}
                  onMouseEnter={hoverOn}
                  onMouseLeave={hoverOff}
                >{c.label}</a>
              ))}
            </div>
          </div>
        </div>
        <div style={{ borderTop: `1px solid ${t.brd}`, paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: 13, color: t.txM }}>© {new Date().getFullYear()} Decypher Lab. All rights reserved.</p>
          <p style={{ fontSize: 13, color: t.txM, fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback', monospace" }}>Crafted with precision in Bangalore</p>
        </div>
      </div>
    </footer>
  );
}

/* ══════════════════ WHATSAPP FAB ══════════════════ */
export function WhatsAppFab() {
  return (
    <motion.a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: "fixed", bottom: 28, right: 28, zIndex: 999,
        width: 62, height: 62, background: "#25D366", borderRadius: "50%",
        display: "flex", alignItems: "center", justifyContent: "center",
        color: "#fff", boxShadow: "0 4px 24px rgba(37,211,102,0.45)",
        textDecoration: "none",
      }}
      whileHover={{ scale: 1.12, rotate: 8 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Chat on WhatsApp"
    >
      <motion.span
        style={{
          position: "absolute", width: "100%", height: "100%",
          borderRadius: "50%", background: "#25D366",
        }}
        animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0, 0.4] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
      />
      <WAIcon size={30} />
    </motion.a>
  );
}

/* ══════════════════ PAGE SHELL (non-home pages) ══════════════════ */
export function PageShell({ children }) {
  const t = getTheme(true);
  return (
    <div style={{
      background: t.bg, color: t.tx,
      fontFamily: "'Sora', 'Sora Fallback', system-ui, sans-serif",
      minHeight: "100vh", overflowX: "hidden",
    }}>
      <Navbar isDark t={t} home={false} />
      <main>{children}</main>
      <CTA t={t} home={false} />
      <Footer t={t} home={false} />
      <WhatsAppFab />
    </div>
  );
}
