import { useState, useEffect, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight, Monitor, Smartphone, Layers, Zap, Send, Cpu, Search } from "lucide-react";
import testimonialBg from "./assets/testimonial-bg.webp";
import { FocusRail } from "./components/ui/focus-rail";
import { SocialConnect } from "./components/ui/connect-with-us";
import { BlurText, FadeIn, FloatingOrbs, WAIcon, getTheme, Navbar, CTA, Footer, WhatsAppFab } from "./site/shared";
import { WA_URL, EMAIL, PHONE, INSTA, LOC, STATS, SERVICES, STEPS, TESTI, FAQS, WEB_PROJECTS } from "./site/data";
import { IMG } from "./site/images";
import { SoftwareShowcase, GrowthSection } from "./site/sections";

// three.js is ~500 KB: load it after first paint, on larger screens, and only if motion is welcome.
const WebGLShader = lazy(() => import("./components/ui/web-gl-shader").then((m) => ({ default: m.WebGLShader })));

const ICONS = { Monitor, Smartphone, Layers, Zap, Cpu, Search };


/* ══════════════════ HERO ══════════════════ */
function Hero({ t }) {
  const go = (hash) => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
  const [showShader, setShowShader] = useState(false);

  useEffect(() => {
    const ok = window.matchMedia("(min-width: 768px)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ok) return undefined;
    const id = setTimeout(() => setShowShader(true), 400);
    return () => clearTimeout(id);
  }, []);

  return (
    <section style={{
      position: "relative", minHeight: "100vh",
      display: "flex", alignItems: "center", justifyContent: "center",
      overflow: "hidden", background: "var(--hero-bg)", padding: "110px 24px 90px",
    }}>
      {/* Static glow shown until (or instead of) the WebGL shader */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 60%, rgba(254,45,45,0.16) 0%, transparent 62%)" }} />

      {/* WebGL animated wave shader (lazy, desktop only) */}
      {showShader && <div style={{ position: "absolute", inset: 0, filter: "var(--shader-filter)" }}><Suspense fallback={null}><WebGLShader /></Suspense></div>}

      {/* Soft dark glow behind the copy so the shader wave never washes out the text */}
      <div style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none", background: "var(--hero-scrim)" }} />

      {/* Dark vignette so text stays readable */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 1,
        background: "var(--hero-vignette)",
        pointerEvents: "none",
      }} />

      {/* Content */}
      <div style={{ maxWidth: 920, width: "100%", textAlign: "center", position: "relative", zIndex: 2 }}>

        {/* Available badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "7px 18px", marginBottom: 40,
            background: "rgba(254,45,45,0.08)", border: "1px solid rgba(254,45,45,0.22)",
            borderRadius: 100, fontSize: 12, fontWeight: 500, color: "var(--ac)",
          }}
        >
          <motion.span
            style={{ width: 6, height: 6, borderRadius: "50%", background: "#fe2d2d", display: "inline-block", flexShrink: 0 }}
            animate={{ opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          Available for new projects
        </motion.div>

        {/* Mono eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{
            fontSize: 11, fontWeight: 600, color: "var(--hero-faint)",
            letterSpacing: "0.18em", textTransform: "uppercase",
            fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback', monospace", marginBottom: 20,
          }}
        >
          // decypher.lab &nbsp;—&nbsp; since 2025
        </motion.p>

        {/* Main headline. The small first line carries the search phrase; the big lines are the brand promise. */}
        <h1 style={{ margin: "0 0 10px", padding: 0 }}>
          <span style={{
            display: "block", fontSize: 13, fontWeight: 600, color: "var(--hero-faint)", letterSpacing: "0.12em",
            textTransform: "uppercase", fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback', monospace", marginBottom: 18,
          }}>Website, app &amp; software development company in Bangalore</span>
          {/* real spaces between the heading's blocks, so crawlers read separate words (invisible between block elements) */}
          {" "}
          <BlurText
            text="We build digital systems"
            delay={55}
            style={{
              display: "block",
              fontSize: "clamp(36px, 6.5vw, 74px)",
              fontWeight: 800, color: "var(--tx)",
              letterSpacing: "-0.04em", lineHeight: 1.06,
              fontFamily: "'Sora', 'Sora Fallback', sans-serif",
            }}
          />
          {" "}
          <span style={{ display: "block", fontSize: "clamp(36px, 6.5vw, 74px)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.06 }}>
            {/* display: inline lets all words share one wrapping line, so "that" never sits alone */}
            <BlurText text="that " delay={55} style={{ display: "inline", color: "var(--tx)" }} />
            <BlurText
              text="grow your business"
              delay={55}
              style={{ display: "inline", color: "var(--ac)", textShadow: "var(--ac-glow)" }}
            />
          </span>
        </h1>

        {/* Decorative rule */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{
            width: 48, height: 2, background: "#fe2d2d",
            borderRadius: 2, margin: "28px auto",
            boxShadow: "0 0 14px rgba(254,45,45,0.6)",
          }}
        />

        {/* Subtitle */}
        {/* Painted immediately: this paragraph is the page's largest element (LCP), so it must not wait for an animation */}
        <p style={{
          fontSize: "clamp(16px, 2.1vw, 18.5px)", color: "var(--hero-sub)", textShadow: "var(--hero-tshadow)",
          lineHeight: 1.78, maxWidth: 600, margin: "0 auto 18px", fontWeight: 400,
        }}>
          High-converting websites, fully scalable software and AI automation, plus
          SEO, AEO &amp; GEO that rank you on Google and get you recommended by AI.
        </p>

        {/* Location / team line */}
        <FadeIn delay={0.65}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 48 }}>
            <span style={{ display: "inline-block", width: 24, height: 1, background: "var(--line)", flexShrink: 0 }} />
            <p style={{ fontSize: 13, color: "var(--hero-faint)", textShadow: "var(--hero-tshadow)", fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback', monospace", letterSpacing: "0.04em" }}>
              A dedicated team from Bangalore, building for businesses worldwide.
            </p>
            <span style={{ display: "inline-block", width: 24, height: 1, background: "var(--line)", flexShrink: 0 }} />
          </div>
        </FadeIn>

        {/* CTA buttons */}
        <FadeIn delay={0.75}>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <button
              onClick={() => go("#work")}
              style={{
                background: "#fe2d2d", color: "#fff",
                padding: "14px 32px", borderRadius: 12,
                fontSize: 14, fontWeight: 700, border: "none", cursor: "pointer",
                display: "inline-flex", alignItems: "center", gap: 8,
                transition: "all 0.3s", fontFamily: "'Sora', 'Sora Fallback', sans-serif",
                boxShadow: "0 4px 20px rgba(254,45,45,0.28)",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 14px 40px rgba(254,45,45,0.48)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(254,45,45,0.28)"; }}
            >
              View Our Work <ArrowRight size={15} />
            </button>
            <button
              onClick={() => window.open(WA_URL, "_blank")}
              style={{
                background: "transparent", color: "var(--tx)",
                padding: "14px 32px", borderRadius: 12,
                fontSize: 14, fontWeight: 500,
                border: "1.5px solid var(--line)",
                display: "inline-flex", alignItems: "center", gap: 8,
                cursor: "pointer", transition: "all 0.3s",
                fontFamily: "'Sora', 'Sora Fallback', sans-serif",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(254,45,45,0.5)"; e.currentTarget.style.color = "#fe2d2d"; e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--line)"; e.currentTarget.style.color = "var(--tx)"; e.currentTarget.style.transform = "none"; }}
            >
              Get Started
            </button>
          </div>
        </FadeIn>

        {/* Proof line: real, live projects */}
        <FadeIn delay={0.9}>
          <p style={{ marginTop: 40, fontSize: 12, color: "var(--hero-faint)", textShadow: "var(--hero-tshadow)", fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback', monospace", letterSpacing: "0.04em", lineHeight: 1.9 }}>
            Live work: <a href="/work" style={{ color: "var(--hero-faint-strong)", textDecoration: "none" }}>Scholar&apos;sEdge · DeviSiddhiDatryai · Kala Kriti · Kalpion · IFQM Moments · Vantage</a>
          </p>
        </FadeIn>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => go("#trust")}
        style={{
          position: "absolute", bottom: "3%", left: "50%",
          transform: "translateX(-50%)", zIndex: 2,
          background: "none", border: "none", cursor: "pointer",
          color: "var(--txF)",
        }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        aria-label="Scroll down"
      >
        <ChevronDown size={26} />
      </motion.button>
    </section>
  );
}

/* ══════════════════ STATS ══════════════════ */
function Stats({ t }) {
  return (
    <section id="trust" style={{
      position: "relative", padding: "80px 24px",
      background: t.bg2,
      borderTop: `1px solid ${t.brd}`,
      borderBottom: `1px solid ${t.brd}`,
    }}>
      <div style={{
        maxWidth: 1100, margin: "0 auto",
        display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 24,
      }}>
        {STATS.map((stat, i) => (
          <FadeIn key={i} delay={i * 0.1} dir="scale">
            <div
              style={{
                textAlign: "center", padding: "32px 20px", borderRadius: 16,
                border: `1px solid ${t.brd}`, transition: "all 0.35s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(254,45,45,0.35)";
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 12px 36px rgba(254,45,45,0.06)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = t.brd;
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{
                fontSize: 42, fontWeight: 800, letterSpacing: "-0.04em",
                marginBottom: 6, color: t.ac,
                fontFamily: "'Fira Code', monospace",
              }}>{stat.s}</div>
              <div style={{ fontSize: 13.5, color: t.txM, fontWeight: 400 }}>{stat.l}</div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

/* ══════════════════ SERVICES ══════════════════ */
function Services({ t, isDark }) {
  return (
    <section id="services" style={{
      position: "relative", padding: "110px 24px",
      background: t.bg, overflow: "hidden",
    }}>
      <FloatingOrbs dark={isDark} />
      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <FadeIn>
          <p style={{
            fontSize: 11, fontWeight: 600, color: t.ac,
            textTransform: "uppercase", letterSpacing: "0.15em",
            marginBottom: 12, fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback', monospace",
          }}>// Services</p>
        </FadeIn>
        <FadeIn delay={0.06}>
          <h2 style={{
            fontSize: "clamp(30px, 4.5vw, 48px)", fontWeight: 800,
            letterSpacing: "-0.03em", marginBottom: 16, lineHeight: 1.1, color: t.tx,
          }}>What we do best</h2>
        </FadeIn>
        <FadeIn delay={0.12}>
          <p style={{ fontSize: 17, color: t.txM, maxWidth: 540, marginBottom: 60, lineHeight: 1.75 }}>
            Websites that convert, software that scales, and search visibility on Google and AI. Every solution is built to move your business forward.
          </p>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
          {SERVICES.map((svc, i) => {
            const Icon = ICONS[svc.icon];
            return (
              <FadeIn key={svc.slug} delay={i * 0.1} dir="scale">
                <a
                  href={svc.path}
                  style={{
                    display: "block", textDecoration: "none",
                    background: t.bg2, border: `1px solid ${t.brd}`, borderRadius: 18,
                    padding: "36px 30px", transition: "all 0.4s", cursor: "pointer",
                    height: "100%", position: "relative", overflow: "hidden",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(254,45,45,0.38)";
                    e.currentTarget.style.transform = "translateY(-6px)";
                    e.currentTarget.style.boxShadow = "0 16px 48px rgba(254,45,45,0.07)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = t.brd;
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div style={{
                    width: 52, height: 52, borderRadius: 14,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: t.ac, marginBottom: 22,
                    background: t.acS, border: `1px solid ${t.acSB}`,
                  }}>
                    <Icon size={26} strokeWidth={1.5} />
                  </div>
                  <h3 style={{ fontSize: 19, fontWeight: 700, marginBottom: 10, color: t.tx, letterSpacing: "-0.01em" }}>{svc.name}</h3>
                  <p style={{ fontSize: 14.5, color: t.txM, lineHeight: 1.72, marginBottom: 20 }}>{svc.cardDesc}</p>
                  <span style={{
                    display: "inline-flex", alignItems: "center", gap: 6,
                    fontSize: 13, fontWeight: 600, color: t.ac,
                  }}>
                    Learn more <ArrowRight size={13} />
                  </span>
                </a>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════ PORTFOLIO ══════════════════ */
const FOCUS_ITEMS = WEB_PROJECTS.map((p) => ({
  id: p.title,
  title: p.title,
  description: p.desc,
  imageSrc: IMG[p.img],
  href: p.link,
  meta: p.cat,
}));

function Portfolio({ t }) {
  return (
    <section id="work" style={{ position: "relative", background: "var(--rail-bg)" }}>
      {/* Section header */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "110px 24px 48px" }}>
        <FadeIn>
          <p style={{ fontSize: 11, fontWeight: 600, color: "var(--ac)", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 12, fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback', monospace" }}>// Portfolio</p>
        </FadeIn>
        <FadeIn delay={0.06}>
          <h2 style={{ fontSize: "clamp(30px, 4.5vw, 48px)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 16, lineHeight: 1.1, color: "var(--tx)" }}>Websites that win customers</h2>
        </FadeIn>
        <FadeIn delay={0.12}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "flex-end", justifyContent: "space-between" }}>
            <p style={{ fontSize: 17, color: "var(--txM)", maxWidth: 560, lineHeight: 1.75 }}>
              Live websites for an academy, an astrologer, a handmade art brand, a dietitian and an exporter, each built to turn visitors into enquiries.
            </p>
            <a href="/work" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--ac)", fontWeight: 600, fontSize: 14, textDecoration: "none", fontFamily: "'Sora', 'Sora Fallback', sans-serif" }}>
              See all projects <ArrowRight size={15} />
            </a>
          </div>
        </FadeIn>
      </div>

      {/* All projects as plain text for crawlers and screen readers (the rail shows one at a time) */}
      <ul className="sr-only">
        {WEB_PROJECTS.map((p) => (
          <li key={p.title}><a href={p.link}>{p.title}</a> — {p.cat}. {p.desc}</li>
        ))}
      </ul>

      <FocusRail items={FOCUS_ITEMS} loop autoPlay={false} />
    </section>
  );
}

/* ══════════════════ PROCESS ══════════════════ */
function Process({ t }) {
  return (
    <section id="process" style={{
      position: "relative", padding: "110px 24px",
      background: t.bg, borderTop: `1px solid ${t.brd}`, overflow: "hidden",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <FadeIn>
          <p style={{ fontSize: 11, fontWeight: 600, color: t.ac, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 12, fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback', monospace" }}>// Process</p>
        </FadeIn>
        <FadeIn delay={0.06}>
          <h2 style={{ fontSize: "clamp(30px, 4.5vw, 48px)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 16, lineHeight: 1.1, color: t.tx }}>How we work</h2>
        </FadeIn>
        <FadeIn delay={0.12}>
          <p style={{ fontSize: 17, color: t.txM, maxWidth: 500, marginBottom: 60, lineHeight: 1.75 }}>
            A clear, proven process — from first call to launch and beyond.
          </p>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
          {STEPS.map((step, i) => (
            <FadeIn key={i} delay={i * 0.09} dir="scale">
              <div
                style={{
                  padding: "36px 26px", borderRadius: 18, height: "100%",
                  background: t.bg2, border: `1px solid ${t.brd}`,
                  transition: "all 0.4s", position: "relative",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(254,45,45,0.35)";
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 12px 32px rgba(254,45,45,0.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = t.brd;
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div style={{
                  width: 44, height: 44, borderRadius: 12, marginBottom: 18,
                  background: t.acS, border: `1.5px solid ${t.acSB}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <span style={{ fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback', monospace", fontSize: 14, color: t.ac, fontWeight: 600 }}>{step.n}</span>
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, color: t.tx }}>{step.t}</h3>
                <p style={{ fontSize: 13.5, color: t.txM, lineHeight: 1.68 }}>{step.d}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════ TESTIMONIALS ══════════════════ */
function Testimonials({ t }) {
  const [ati, setAti] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setAti((p) => (p + 1) % TESTI.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="testimonials" style={{
      position: "relative", padding: "110px 24px",
      backgroundImage: `url(${testimonialBg})`,
      backgroundSize: "cover", backgroundPosition: "center", overflow: "hidden",
    }}>
      <div style={{ position: "absolute", inset: 0, background: "var(--overlay)" }} />
      <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <FadeIn>
          <p style={{ fontSize: 11, fontWeight: 600, color: "var(--ac)", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 12, fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback', monospace" }}>// Testimonials</p>
        </FadeIn>
        <FadeIn delay={0.06}>
          <h2 style={{ fontSize: "clamp(30px, 4.5vw, 48px)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 60, lineHeight: 1.1, color: "var(--tx)" }}>What clients say</h2>
        </FadeIn>
        <FadeIn delay={0.15}>
          <div style={{
            position: "relative", minHeight: 240, padding: "40px 32px", borderRadius: 24,
            background: "var(--glass)",
            border: "1px solid var(--brd)", backdropFilter: "blur(12px)",
          }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={ati}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <div style={{
                  fontSize: 52, lineHeight: 1, marginBottom: 18,
                  color: "var(--ac)", opacity: 0.45,
                  fontFamily: "'Fira Code', monospace",
                }}>"</div>
                <p style={{
                  fontSize: "clamp(15px, 2.5vw, 18px)", color: "var(--tx)",
                  lineHeight: 1.82, fontStyle: "italic", marginBottom: 28,
                }}>{TESTI[ati].text}</p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: "50%",
                    background: "linear-gradient(135deg, #fe2d2d, #c41010)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#000", fontSize: 15, fontWeight: 700,
                  }}>{TESTI[ati].ini}</div>
                  <div style={{ textAlign: "left" }}>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "var(--tx)" }}>{TESTI[ati].name}</div>
                    <div style={{ fontSize: 13, color: "var(--txM)" }}>{TESTI[ati].role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 28 }}>
            {TESTI.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => setAti(i)}
                animate={{ width: i === ati ? 32 : 10 }}
                transition={{ duration: 0.4 }}
                style={{
                  height: 10, borderRadius: 100, border: "none", cursor: "pointer", padding: 0,
                  background: i === ati ? "#fe2d2d" : "var(--brd)",
                  boxShadow: i === ati ? "0 0 12px rgba(254,45,45,0.5)" : "none",
                }}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}


/* ══════════════════ CONTACT ══════════════════ */
// ← Paste your Web3Forms access key here (get it free at web3forms.com)
const WEB3FORMS_KEY = "b5587dc2-e831-4096-8eb2-41b9ad088f19";

function Contact({ t, isDark }) {
  const [form, setForm] = useState({ name: "", contact: "", message: "" }); 
  const [status, setStatus] = useState("idle"); // "idle" | "sending" | "sent" | "error"

  const sub = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New enquiry from ${form.name} — Decypher Lab`,
          name: form.name,
          "Email or Phone": form.contact,
          message: form.message,
          from_name: "Decypher Lab Website",
        }),
      });
      const data = await res.json();
      if (data.success) {
        if (typeof window !== "undefined" && window.gtag) window.gtag("event", "generate_lead", { form: "contact" });
        setStatus("sent");
        setForm({ name: "", contact: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 4000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const inputStyle = {
    width: "100%", padding: "14px 18px",
    border: `1.5px solid ${t.brd}`, borderRadius: 10,
    background: t.bg, color: t.tx,
    fontSize: 14.5, fontFamily: "'Sora', 'Sora Fallback', sans-serif",
    outline: "none", transition: "border-color 0.3s",
  };

  return (
    <section id="contact" style={{
      position: "relative", padding: "110px 24px",
      background: t.bg, borderTop: `1px solid ${t.brd}`, overflow: "hidden",
    }}>
      <FloatingOrbs dark={isDark} />
      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <FadeIn>
          <p style={{ fontSize: 11, fontWeight: 600, color: t.ac, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 12, fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback', monospace" }}>// Contact</p>
        </FadeIn>
        <FadeIn delay={0.06}>
          <h2 style={{ fontSize: "clamp(30px, 4.5vw, 48px)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 60, lineHeight: 1.1, color: t.tx }}>Get in touch</h2>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 48 }}>
          <FadeIn delay={0.12}>
            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              <p style={{ fontSize: 16, color: t.txM, lineHeight: 1.8 }}>
                Have a project in mind? We&apos;d love to hear about it. Reach out and let&apos;s start a conversation.
              </p>
              <SocialConnect
                email={EMAIL}
                phone={PHONE}
                instagram={INSTA}
                whatsapp={WA_URL}
                location={LOC}
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.22}>
            <form onSubmit={sub} style={{
              display: "flex", flexDirection: "column", gap: 18,
              padding: "36px 32px", borderRadius: 22,
              background: t.bg2, border: `1px solid ${t.brd}`,
            }}>
              {[
                { key: "name", label: "Your Name", placeholder: "John Doe" },
                { key: "contact", label: "Email or Phone", placeholder: "you@company.com" },
              ].map((f) => (
                <div key={f.key}>
                  <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: t.txM, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback', monospace" }}>{f.label}</label>
                  <input
                    type="text"
                    placeholder={f.placeholder}
                    required
                    value={form[f.key]}
                    onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                    style={inputStyle}
                    onFocus={(e) => { e.currentTarget.style.borderColor = t.ac; }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = t.brd; }}
                  />
                </div>
              ))}
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: t.txM, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback', monospace" }}>Message</label>
                <textarea
                  placeholder="Tell us about your project..."
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  style={{ ...inputStyle, resize: "vertical", minHeight: 120 }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = t.ac; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = t.brd; }}
                />
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                style={{
                  background: status === "sent" ? "#22c55e" : status === "error" ? "#ef4444" : t.ac,
                  color: "#fff", padding: "15px 34px",
                  borderRadius: 12, fontSize: 14.5, fontWeight: 700,
                  border: "none", cursor: status === "sending" ? "not-allowed" : "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                  transition: "all 0.3s", marginTop: 6,
                  fontFamily: "'Sora', 'Sora Fallback', sans-serif",
                  opacity: status === "sending" ? 0.7 : 1,
                }}
                onMouseEnter={(e) => { if (status === "idle") { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(254,45,45,0.35)"; } }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
              >
                {status === "sending" && "Sending…"}
                {status === "sent" && "Message Sent ✓"}
                {status === "error" && "Failed — try WhatsApp"}
                {status === "idle" && <><span>Send Message</span><Send size={16} /></>}
              </button>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}


function FAQ({ t }) {
  return (
    <section id="faq" style={{
      position: "relative", padding: "110px 24px",
      background: t.bg, borderTop: `1px solid ${t.brd}`, overflow: "hidden",
    }}>
      <div style={{ maxWidth: 800, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <FadeIn>
          <p style={{ fontSize: 11, fontWeight: 600, color: t.ac, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 12, fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback', monospace" }}>// FAQ</p>
        </FadeIn>
        <FadeIn delay={0.06}>
          <h2 style={{ fontSize: "clamp(30px, 4.5vw, 48px)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 40, lineHeight: 1.1, color: t.tx }}>Frequently asked questions</h2>
        </FadeIn>
        {FAQS.map((f) => (
          <details key={f.q} style={{ borderBottom: `1px solid ${t.brd}`, padding: "20px 0" }}>
            <summary style={{ cursor: "pointer", fontSize: 18, fontWeight: 600, color: t.tx, listStylePosition: "outside" }}>{f.q}</summary>
            <p style={{ fontSize: 16, color: t.txM, lineHeight: 1.75, marginTop: 12 }}>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* ══════════════════ ROOT ══════════════════ */
export default function DecypherLab() {
  const t = getTheme(true);

  return (
    <div style={{
      background: t.bg, color: t.tx,
      fontFamily: "'Sora', 'Sora Fallback', system-ui, sans-serif",
      minHeight: "100vh",
      overflowX: "hidden",
    }}>
      <Navbar isDark t={t} home />
      <main>
        <Hero t={t} />
        <Stats t={t} />
        <Services t={t} isDark />
        <Portfolio t={t} />
        <SoftwareShowcase t={t} headingLevel={3} />
        <GrowthSection t={t} />
        <Process t={t} />
        <Testimonials t={t} />
        <FAQ t={t} />
        <CTA t={t} home />
        <Contact t={t} isDark />
      </main>
      <Footer t={t} home />
      <WhatsAppFab />
    </div>
  );
}
