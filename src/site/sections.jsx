import { ArrowRight, ArrowUpRight, Check, Search, Bot, Megaphone, MessageSquareText, CodeXml } from "lucide-react";
import { FadeIn, FloatingOrbs, WAIcon } from "./shared";
import { SOFTWARE_PROJECTS, WEB_PROJECTS, GROWTH_PILLARS, GROWTH_CLIENTS, waLink } from "./data";
import { IMG } from "./images";

const PILLAR_ICONS = { Search, Bot, Megaphone, MessageSquareText };
const mono = "'JetBrains Mono', 'JetBrains Mono Fallback', monospace";

/* ══════════════════ SMALL PIECES ══════════════════ */
export function Eyebrow({ t, children, color }) {
  return (
    <p style={{ fontSize: 11, fontWeight: 600, color: color || t.ac, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 12, fontFamily: mono }}>{children}</p>
  );
}

export function SectionTitle({ t, children, mb = 16 }) {
  return (
    <h2 style={{ fontSize: "clamp(30px, 4.5vw, 48px)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: mb, lineHeight: 1.1, color: t.tx }}>{children}</h2>
  );
}

const hoverLift = (t) => ({
  onMouseEnter: (e) => { e.currentTarget.style.borderColor = "rgba(254,45,45,0.38)"; e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 16px 48px rgba(254,45,45,0.07)"; },
  onMouseLeave: (e) => { e.currentTarget.style.borderColor = t.brd; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; },
});

function Chip({ t, children }) {
  return (
    <span style={{ fontSize: 11.5, fontFamily: mono, color: t.txM, border: `1px solid ${t.brd}`, borderRadius: 100, padding: "5px 11px", whiteSpace: "nowrap" }}>{children}</span>
  );
}

function PrimaryLink({ t, href, children, external = true }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      style={{
        background: t.ac, color: "#fff", padding: "12px 24px", borderRadius: 12,
        fontSize: 13.5, fontWeight: 700, textDecoration: "none",
        display: "inline-flex", alignItems: "center", gap: 8, transition: "all 0.3s",
        boxShadow: "0 4px 20px rgba(254,45,45,0.28)",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 14px 40px rgba(254,45,45,0.48)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(254,45,45,0.28)"; }}
    >{children}</a>
  );
}

function GhostLink({ t, href, children, external = true }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      style={{
        background: "transparent", color: t.tx, padding: "12px 24px", borderRadius: 12,
        fontSize: 13.5, fontWeight: 500, textDecoration: "none",
        border: "1.5px solid var(--line)",
        display: "inline-flex", alignItems: "center", gap: 8, transition: "all 0.3s",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(254,45,45,0.5)"; e.currentTarget.style.color = t.ac; e.currentTarget.style.transform = "translateY(-3px)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--line)"; e.currentTarget.style.color = t.tx; e.currentTarget.style.transform = "none"; }}
    >{children}</a>
  );
}

function Shot({ t, img, alt, eager = false }) {
  return (
    <div style={{ borderRadius: 14, overflow: "hidden", border: `1px solid ${t.brd}`, aspectRatio: "16 / 9", background: "var(--shot-bg)", boxShadow: "var(--shot-shadow)" }}>
      <img src={IMG[img]} alt={alt} width={1200} height={675} loading={eager ? "eager" : "lazy"} decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
    </div>
  );
}

/* ══════════════════ SOFTWARE & AI SHOWCASE ══════════════════ */
export function SoftwareShowcase({ t, headingLevel = 3 }) {
  const H = `h${headingLevel}`;
  return (
    <section id="software" style={{ position: "relative", padding: "110px 24px", background: t.bg2, borderTop: `1px solid ${t.brd}`, overflow: "hidden" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <FadeIn><Eyebrow t={t}>// Software &amp; AI</Eyebrow></FadeIn>
        <FadeIn delay={0.06}>
          <SectionTitle t={t}>Fully scalable software, <span style={{ color: t.ac }}>built and running</span></SectionTitle>
        </FadeIn>
        <FadeIn delay={0.12}>
          <p style={{ fontSize: 17, color: t.txM, maxWidth: 640, marginBottom: 56, lineHeight: 1.75 }}>
            Beyond websites, we engineer high-performance products: a multi-tenant SaaS, a computer-vision app on AWS and a full ERP.
            Each one is live and used by real people.
          </p>
        </FadeIn>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          {SOFTWARE_PROJECTS.map((p, i) => (
            <FadeIn key={p.title} delay={0.05} dir="scale">
              <article
                style={{
                  display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: 0,
                  background: t.bg, border: `1px solid ${t.brd}`, borderRadius: 22, overflow: "hidden", transition: "all 0.4s",
                }}
                {...hoverLift(t)}
              >
                <div style={{ padding: 22, order: i % 2 ? 2 : 0, background: `radial-gradient(ellipse at 50% 40%, ${p.accent}33 0%, transparent 70%)` }}>
                  <Shot t={t} img={p.img} alt={`${p.title}: ${p.cat}`} />
                </div>
                <div style={{ padding: "30px 32px 34px", display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: t.ac, fontFamily: mono, marginBottom: 10 }}>{p.cat}</span>
                  <H style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em", color: t.tx, marginBottom: 12 }}>{p.title}</H>
                  <p style={{ fontSize: 15, color: t.txM, lineHeight: 1.75, marginBottom: 20 }}>{p.desc}</p>
                  <ul style={{ listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "8px 18px", marginBottom: 20 }}>
                    {p.highlights.map((h) => (
                      <li key={h} style={{ display: "flex", gap: 8, fontSize: 13.5, color: t.tx, lineHeight: 1.5 }}>
                        <Check size={16} strokeWidth={2.4} style={{ color: t.ac, flexShrink: 0, marginTop: 2 }} />{h}
                      </li>
                    ))}
                  </ul>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
                    {p.stack.map((s) => <Chip key={s} t={t}>{s}</Chip>)}
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: "auto", alignItems: "center" }}>
                    {p.link && <PrimaryLink t={t} href={p.link}>Visit live <ArrowUpRight size={16} /></PrimaryLink>}
                    {p.code && <GhostLink t={t} href={p.code}><CodeXml size={16} /> View code</GhostLink>}
                    {p.caseStudy && <GhostLink t={t} href={p.caseStudy} external={false}>Read case study <ArrowUpRight size={15} /></GhostLink>}
                    {!p.link && <span style={{ fontSize: 12.5, color: t.txM, fontFamily: mono }}>Internal system · screenshot from a demo account</span>}
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.1}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center", justifyContent: "space-between", marginTop: 44, padding: "26px 30px", borderRadius: 18, border: `1px solid ${t.acSB}`, background: t.acS }}>
            <p style={{ fontSize: 16.5, color: t.tx, fontWeight: 600, maxWidth: 620, lineHeight: 1.55 }}>
              Need a SaaS, ERP, internal tool or AI system? We scope it, build it and keep it running.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <PrimaryLink t={t} href={waLink("custom software")}><WAIcon size={17} /> Discuss your software</PrimaryLink>
              <GhostLink t={t} href="/services/custom-software" external={false}>How we build <ArrowRight size={15} /></GhostLink>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ══════════════════ SEO · AEO · GEO + MARKETING ══════════════════ */
export function GrowthSection({ t }) {
  return (
    <section id="growth" style={{ position: "relative", padding: "110px 24px", background: t.bg, borderTop: `1px solid ${t.brd}`, overflow: "hidden" }}>
      <FloatingOrbs dark />
      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <FadeIn><Eyebrow t={t}>// SEO · AEO · GEO · Digital Marketing</Eyebrow></FadeIn>
        <FadeIn delay={0.06}>
          <SectionTitle t={t}>Rank on Google. <span style={{ color: t.ac, textShadow: "var(--ac-glow)" }}>Get recommended by AI.</span></SectionTitle>
        </FadeIn>
        <FadeIn delay={0.12}>
          <p style={{ fontSize: 17, color: t.txM, maxWidth: 700, marginBottom: 56, lineHeight: 1.75 }}>
            Your customers search on Google and, more and more, ask ChatGPT, Gemini and Perplexity. We optimise for both:
            SEO for rankings, AEO for direct answers, GEO for AI recommendations, and digital marketing that turns the traffic into enquiries.
          </p>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 18, marginBottom: 72 }}>
          {GROWTH_PILLARS.map((p, i) => {
            const Icon = PILLAR_ICONS[p.icon];
            return (
              <FadeIn key={p.k} delay={i * 0.08} dir="scale">
                <div style={{ background: t.bg2, border: `1px solid ${t.brd}`, borderRadius: 18, padding: "30px 26px", height: "100%", transition: "all 0.4s" }} {...hoverLift(t)}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                    <div style={{ width: 50, height: 50, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", color: t.ac, background: t.acS, border: `1px solid ${t.acSB}` }}>
                      <Icon size={24} strokeWidth={1.6} />
                    </div>
                    <span style={{ fontFamily: "'Fira Code', monospace", fontSize: 22, fontWeight: 700, color: t.ac, opacity: 0.85 }}>{p.k}</span>
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: t.tx, marginBottom: 10, letterSpacing: "-0.01em" }}>{p.t}</h3>
                  <p style={{ fontSize: 14, color: t.txM, lineHeight: 1.72 }}>{p.d}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 22 }}>
            <span style={{ position: "relative", width: 8, height: 8, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 12px rgba(34,197,94,0.8)" }} />
            <h3 style={{ fontSize: 13, fontWeight: 600, color: t.tx, letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: mono }}>Ranking &amp; marketing right now</h3>
          </div>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: 20 }}>
          {GROWTH_CLIENTS.map((c, i) => (
            <FadeIn key={c.title} delay={i * 0.1} dir="scale">
              <a href={c.link} target="_blank" rel="noopener noreferrer" style={{ display: "block", textDecoration: "none", height: "100%" }}>
                <div style={{ background: t.bg2, border: `1px solid ${t.brd}`, borderRadius: 20, padding: 18, height: "100%", transition: "all 0.4s", display: "flex", flexDirection: "column", gap: 18 }} {...hoverLift(t)}>
                  <Shot t={t} img={c.img} alt={`${c.title} website, which Decypher Lab ranks and markets`} />
                  <div style={{ padding: "0 6px 6px" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 8 }}>
                      <span style={{ fontSize: 19, fontWeight: 700, color: t.tx }}>{c.title}</span>
                      <ArrowUpRight size={18} style={{ color: t.ac, flexShrink: 0 }} />
                    </div>
                    <p style={{ fontSize: 14, color: t.txM, lineHeight: 1.7 }}>{c.what}</p>
                  </div>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.1}>
          <div style={{ marginTop: 44, padding: "34px 32px", borderRadius: 22, background: "var(--growth-cta)", border: `1px solid ${t.acSB}`, display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ maxWidth: 600 }}>
              <p style={{ fontSize: 22, fontWeight: 800, color: t.tx, letterSpacing: "-0.02em", marginBottom: 8 }}>Free Google + AI visibility check</p>
              <p style={{ fontSize: 15, color: t.txM, lineHeight: 1.7 }}>
                Send us your website. We will check how you show up on Google, ChatGPT and Perplexity and send back the top fixes, free and with no obligation.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <PrimaryLink t={t} href={waLink("a free SEO + AI visibility check")}><WAIcon size={17} /> Get my free check</PrimaryLink>
              <GhostLink t={t} href="/services/seo-aeo-geo" external={false}>SEO, AEO &amp; GEO <ArrowRight size={15} /></GhostLink>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ══════════════════ WEBSITE GRID (work page) ══════════════════ */
export function WebsiteGrid({ t }) {
  return (
    <section id="websites" style={{ position: "relative", padding: "100px 24px", background: t.bg, borderTop: `1px solid ${t.brd}` }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeIn><Eyebrow t={t}>// Websites</Eyebrow></FadeIn>
        <FadeIn delay={0.06}><SectionTitle t={t} mb={48}>Websites built to convert</SectionTitle></FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))", gap: 22 }}>
          {WEB_PROJECTS.map((p, i) => (
            <FadeIn key={p.title} delay={(i % 2) * 0.08} dir="scale">
              <article style={{ background: t.bg2, border: `1px solid ${t.brd}`, borderRadius: 20, padding: 18, height: "100%", display: "flex", flexDirection: "column", gap: 18, transition: "all 0.4s" }} {...hoverLift(t)}>
                <Shot t={t} img={p.img} alt={`${p.title}: ${p.cat}`} eager={i < 2} />
                <div style={{ padding: "0 8px 8px", display: "flex", flexDirection: "column", flex: 1 }}>
                  <span style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: t.ac, fontFamily: mono, marginBottom: 8 }}>{p.cat}</span>
                  <h3 style={{ fontSize: 22, fontWeight: 800, color: t.tx, letterSpacing: "-0.02em", marginBottom: 10 }}>{p.title}</h3>
                  <p style={{ fontSize: 14.5, color: t.txM, lineHeight: 1.72, marginBottom: 16 }}>{p.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
                    {p.tags.map((s) => <Chip key={s} t={t}>{s}</Chip>)}
                  </div>
                  <div style={{ marginTop: "auto" }}>
                    <GhostLink t={t} href={p.link}>Visit site <ArrowUpRight size={15} /></GhostLink>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
