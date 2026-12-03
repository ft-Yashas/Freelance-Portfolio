import { ArrowRight, Check, Monitor, Smartphone, Layers, Zap, Cpu, Search } from "lucide-react";
import { PageShell, BlurText, FadeIn, FloatingOrbs, GridBg, WAIcon, getTheme } from "./shared";
import { SERVICES, ABOUT, WORK, PRIVACY, CONTACT, EMAIL, PHONE, LOC, serviceBySlug, waLink, WA_URL, KIND_CRUMB, KEYWORDS, LOCALITIES, FOUNDER, UPDATED_LABEL } from "./data";
import { SoftwareShowcase, GrowthSection, WebsiteGrid } from "./sections";

const ICONS = { Monitor, Smartphone, Layers, Zap, Cpu, Search };
const t = getTheme(true);

/* ══════════════════ SHARED PIECES ══════════════════ */
function Eyebrow({ children, color = t.ac }) {
  return (
    <p style={{
      fontSize: 11, fontWeight: 600, color, textTransform: "uppercase",
      letterSpacing: "0.15em", marginBottom: 12, fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback', monospace",
    }}>{children}</p>
  );
}

function H2({ children, mb = 16 }) {
  return (
    <h2 style={{
      fontSize: "clamp(30px, 4.5vw, 48px)", fontWeight: 800,
      letterSpacing: "-0.03em", marginBottom: mb, lineHeight: 1.1, color: t.tx,
    }}>{children}</h2>
  );
}

function Crumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" style={{ marginBottom: 28 }}>
      <ol style={{ display: "flex", flexWrap: "wrap", gap: 8, listStyle: "none", fontSize: 12.5, fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback', monospace", color: t.txM }}>
        {items.map((it, i) => (
          <li key={it.label} style={{ display: "flex", gap: 8 }}>
            {it.href ? <a href={it.href} style={{ color: t.txM, textDecoration: "none" }}>{it.label}</a> : <span aria-current="page" style={{ color: t.tx }}>{it.label}</span>}
            {i < items.length - 1 && <span aria-hidden>/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function PageHero({ crumbs, eyebrow, lead, accent, answer, primary, secondary, byline }) {
  return (
    <section style={{ position: "relative", padding: "150px 24px 90px", background: t.bg, overflow: "hidden" }}>
      <GridBg color="var(--grid-line)" />
      <FloatingOrbs dark />
      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <Crumbs items={crumbs} />
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 style={{ margin: "0 0 24px", maxWidth: 860 }}>
          <BlurText
            text={lead}
            delay={45}
            style={{
              display: "flex", fontSize: "clamp(34px, 5.6vw, 64px)", fontWeight: 800,
              letterSpacing: "-0.04em", lineHeight: 1.08, color: t.tx,
            }}
          />
          {" "}
          <BlurText
            text={accent}
            delay={45}
            style={{
              display: "flex", fontSize: "clamp(34px, 5.6vw, 64px)", fontWeight: 800,
              letterSpacing: "-0.04em", lineHeight: 1.08, color: t.ac,
              textShadow: "var(--ac-glow)",
            }}
          />
        </h1>
        {byline && (
          <p style={{ fontSize: 13, color: t.txM, marginBottom: 18, fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback', monospace" }}>{byline}</p>
        )}
        {/* Painted immediately: this paragraph is the page's largest element (LCP), so it must not wait for an animation */}
        <p style={{ fontSize: "clamp(16px, 2vw, 19px)", color: "var(--hero-sub)", lineHeight: 1.8, maxWidth: 760, marginBottom: 38 }}>{answer}</p>
        <FadeIn delay={0.4}>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a
              href={primary.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: t.ac, color: "#fff", padding: "14px 30px", borderRadius: 12,
                fontSize: 14, fontWeight: 700, textDecoration: "none",
                display: "inline-flex", alignItems: "center", gap: 8, transition: "all 0.3s",
                boxShadow: "0 4px 20px rgba(254,45,45,0.28)",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 14px 40px rgba(254,45,45,0.48)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(254,45,45,0.28)"; }}
            >
              <WAIcon size={18} /> {primary.label}
            </a>
            <a
              href={secondary.href}
              style={{
                background: "transparent", color: t.tx, padding: "14px 30px", borderRadius: 12,
                fontSize: 14, fontWeight: 500, textDecoration: "none",
                border: "1.5px solid var(--line)",
                display: "inline-flex", alignItems: "center", gap: 8, transition: "all 0.3s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(254,45,45,0.5)"; e.currentTarget.style.color = t.ac; e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--line)"; e.currentTarget.style.color = t.tx; e.currentTarget.style.transform = "none"; }}
            >
              {secondary.label} <ArrowRight size={15} />
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Card({ children, style }) {
  return (
    <div
      style={{
        background: t.bg2, border: `1px solid ${t.brd}`, borderRadius: 18,
        padding: "32px 28px", transition: "all 0.4s", height: "100%", ...style,
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(254,45,45,0.38)"; e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 16px 48px rgba(254,45,45,0.07)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = t.brd; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
    >{children}</div>
  );
}

function FaqList({ faqs }) {
  return faqs.map((f) => (
    <details key={f.q} style={{ borderBottom: `1px solid ${t.brd}`, padding: "20px 0" }}>
      <summary style={{ cursor: "pointer", fontSize: 18, fontWeight: 600, color: t.tx, listStylePosition: "outside" }}>{f.q}</summary>
      <p style={{ fontSize: 16, color: t.txM, lineHeight: 1.75, marginTop: 12 }}>{f.a}</p>
    </details>
  ));
}

/* ══════════════════ SERVICE PAGE ══════════════════ */
export function ServicePage({ slug }) {
  const svc = serviceBySlug(slug);
  const related = svc.related.map(serviceBySlug).filter(Boolean);
  const crumb = KIND_CRUMB[svc.kind] || KIND_CRUMB.service;
  const near = KEYWORDS[svc.path]?.near;
  const heads = { includes: "What’s included", idealFor: "Built for businesses like yours", approach: "Our approach", ...(svc.heads || {}) };
  const isStory = svc.kind === "case" || svc.kind === "guide" || svc.kind === "blog";

  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: crumb.label, href: crumb.path }, { label: svc.name }]}
        eyebrow={`// ${svc.kind === "case" ? "Case study" : svc.kind === "guide" ? "Guide" : svc.name}`}
        lead={svc.h1Lead}
        accent={svc.h1Accent}
        answer={svc.answer}
        byline={isStory ? `By ${FOUNDER.name}, ${FOUNDER.role} · Updated ${UPDATED_LABEL}` : null}
        primary={{ label: "Get a fixed quote on WhatsApp", href: waLink(svc.name) }}
        secondary={{ label: "See our work", href: "/work" }}
      />

      {svc.takeaways && (
        <section style={{ padding: "0 24px 56px", background: t.bg }}>
          <aside aria-label="Key takeaways" style={{
            maxWidth: 1100, margin: "0 auto", padding: "26px 28px", borderRadius: 18,
            border: `1px solid ${t.acSB}`, background: t.acS,
          }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: t.ac, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 14, fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback', monospace" }}>Key takeaways</p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
              {svc.takeaways.map((x) => (
                <li key={x} style={{ display: "flex", gap: 12, fontSize: 15.5, color: t.tx, lineHeight: 1.7 }}>
                  <span style={{ color: t.ac, flexShrink: 0, marginTop: 4 }}><Check size={17} strokeWidth={2.4} /></span>
                  {x}
                </li>
              ))}
            </ul>
          </aside>
        </section>
      )}

      {svc.links && svc.links.length > 0 && (
        <section style={{ padding: "36px 24px", background: t.bg, borderTop: `1px solid ${t.brd}` }}>
          <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
            {svc.links.map((l) => (
              <a key={l.href} href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})} style={{
                display: "inline-flex", alignItems: "center", gap: 8, padding: "12px 20px", borderRadius: 999,
                border: `1px solid ${t.acSB}`, background: t.acS, color: t.tx, fontSize: 14, fontWeight: 600, textDecoration: "none",
              }}>{l.label} <ArrowRight size={14} /></a>
            ))}
          </div>
        </section>
      )}

      {svc.sections && (
        <article style={{ padding: "40px 24px 80px", background: t.bg }}>
          <div style={{ maxWidth: 780, margin: "0 auto" }}>
            {svc.sections.map((sec, si) => (
              <section key={sec.h} style={{ marginBottom: 44 }}>
                <h2 style={{ fontSize: "clamp(22px, 3vw, 28px)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.25, color: t.tx, marginBottom: 16 }}>{sec.h}</h2>
                {sec.p.map((para, pi) => (
                  <p key={pi} style={{ fontSize: 17, color: t.txM, lineHeight: 1.85, marginBottom: 16 }}>{para}</p>
                ))}
                {sec.list && (() => {
                  const L = sec.ordered ? "ol" : "ul";
                  return (
                    <L style={{ paddingLeft: 22, margin: "8px 0 0", listStyle: sec.ordered ? "decimal" : "disc", color: t.txM }}>
                      {sec.list.map((li) => (
                        <li key={li} style={{ fontSize: 16.5, lineHeight: 1.8, marginBottom: 8 }}>{li}</li>
                      ))}
                    </L>
                  );
                })()}
                {svc.cta && si === Math.floor(svc.sections.length / 2) && (
                  <aside style={{ margin: "36px 0 8px", padding: "22px 24px", borderRadius: 16, border: `1px solid ${t.acSB}`, background: t.acS }}>
                    <p style={{ fontSize: 16, fontWeight: 700, color: t.tx, marginBottom: 6 }}>{svc.cta.t}</p>
                    <p style={{ fontSize: 15, color: t.txM, lineHeight: 1.7, marginBottom: 12 }}>{svc.cta.d}</p>
                    <a href={waLink(svc.cta.topic)} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: t.ac, color: "#fff", padding: "11px 20px", borderRadius: 10, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>
                      <WAIcon size={16} /> {svc.cta.label}
                    </a>
                  </aside>
                )}
              </section>
            ))}
          </div>
        </article>
      )}

      {svc.stats && (
        <section style={{ padding: "80px 24px", background: t.bg, borderTop: `1px solid ${t.brd}` }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <FadeIn><Eyebrow>// By the numbers</Eyebrow></FadeIn>
            <FadeIn delay={0.06}><H2 mb={36}>Facts worth knowing</H2></FadeIn>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
              {svc.stats.map((s) => (
                <Card key={s.v} style={{ background: t.bg2 }}>
                  <p style={{ fontSize: 30, fontWeight: 800, color: t.ac, letterSpacing: "-0.02em", marginBottom: 10 }}>{s.v}</p>
                  <p style={{ fontSize: 15, color: t.tx, lineHeight: 1.65, marginBottom: 14 }}>{s.d}</p>
                  <p style={{ fontSize: 12.5, color: t.txM, fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback', monospace" }}>
                    Source: <a href={s.url} target="_blank" rel="noopener" style={{ color: t.txM, textDecoration: "underline" }}>{s.src}</a>
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {svc.table && (
        <section style={{ padding: "80px 24px", background: t.bg2, borderTop: `1px solid ${t.brd}` }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <FadeIn><Eyebrow>// Compare</Eyebrow></FadeIn>
            <FadeIn delay={0.06}><H2 mb={32}>{svc.table.title}</H2></FadeIn>
            <div style={{ overflowX: "auto", borderRadius: 16, border: `1px solid ${t.brd}`, background: t.bg }}>
              <table style={{ width: "100%", minWidth: 640, borderCollapse: "collapse", fontSize: 14.5, lineHeight: 1.6 }}>
                <caption style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{svc.table.title}</caption>
                <thead>
                  <tr>
                    {svc.table.cols.map((c, i) => (
                      <th key={i} scope="col" style={{ textAlign: "left", padding: "14px 18px", color: t.tx, fontWeight: 700, background: t.bg2, borderBottom: `1px solid ${t.brd}` }}>{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {svc.table.rows.map((r) => (
                    <tr key={r[0]}>
                      {r.map((cell, i) => i === 0
                        ? <th key={i} scope="row" style={{ textAlign: "left", padding: "14px 18px", color: t.tx, fontWeight: 600, borderBottom: `1px solid ${t.brd}`, verticalAlign: "top" }}>{cell}</th>
                        : <td key={i} style={{ padding: "14px 18px", color: t.txM, borderBottom: `1px solid ${t.brd}`, verticalAlign: "top" }}>{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {svc.shot && (
        <section style={{ padding: "0 24px 72px", background: t.bg }}>
          <figure style={{ maxWidth: 1000, margin: "0 auto" }}>
            <div style={{ borderRadius: 18, overflow: "hidden", border: `1px solid ${t.brd}`, boxShadow: "0 24px 60px -30px rgba(0,0,0,0.35)", background: t.bg2 }}>
              <img
                src={`/screens/${svc.shot.img}.webp`}
                srcSet={`/screens/${svc.shot.img}-640.webp 640w, /screens/${svc.shot.img}.webp 1200w`}
                sizes="(max-width: 1048px) calc(100vw - 48px), 1000px"
                alt={svc.shot.alt}
                width={1200}
                height={675}
                loading="lazy"
                decoding="async"
                style={{ display: "block", width: "100%", height: "auto" }}
              />
            </div>
            <figcaption style={{ marginTop: 14, textAlign: "center", fontSize: 13, color: t.txM, fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback', monospace" }}>
              {svc.shot.alt}
            </figcaption>
          </figure>
        </section>
      )}

      {svc.includes && (<>
      <section style={{ padding: "100px 24px", background: t.bg2, borderTop: `1px solid ${t.brd}`, borderBottom: `1px solid ${t.brd}` }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn><Eyebrow>{isStory ? "// The details" : "// What you get"}</Eyebrow></FadeIn>
          <FadeIn delay={0.06}><H2 mb={48}>{heads.includes}</H2></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
            {svc.includes.map((it, i) => (
              <FadeIn key={it.t} delay={i * 0.07} dir="scale">
                <Card style={{ background: t.bg }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12, marginBottom: 18,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: t.ac, background: t.acS, border: `1px solid ${t.acSB}`,
                  }}><Check size={22} strokeWidth={2} /></div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10, color: t.tx, letterSpacing: "-0.01em" }}>{it.t}</h3>
                  <p style={{ fontSize: 14.5, color: t.txM, lineHeight: 1.72 }}>{it.d}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section style={{ position: "relative", padding: "100px 24px", background: t.bg, overflow: "hidden" }}>
        <FloatingOrbs dark />
        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 56 }}>
          <div>
            <FadeIn><Eyebrow>{isStory ? "// At a glance" : "// Who it’s for"}</Eyebrow></FadeIn>
            <FadeIn delay={0.06}><H2 mb={28}>{heads.idealFor}</H2></FadeIn>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 16 }}>
              {svc.idealFor.map((x, i) => (
                <li key={x}>
                  <FadeIn delay={0.1 + i * 0.06} style={{ display: "flex", gap: 14, color: t.txM, fontSize: 16, lineHeight: 1.7 }}>
                    <span style={{ color: t.ac, flexShrink: 0, marginTop: 4 }}><Check size={18} strokeWidth={2.2} /></span>
                    {x}
                  </FadeIn>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <FadeIn><Eyebrow>// How we do it</Eyebrow></FadeIn>
            <FadeIn delay={0.06}><H2 mb={28}>{heads.approach}</H2></FadeIn>
            <ol style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 22 }}>
              {svc.approach.map((s, i) => (
                <li key={s.t}>
                  <FadeIn delay={0.1 + i * 0.08} style={{ display: "flex", gap: 18 }}>
                    <span style={{ fontFamily: "'Fira Code', monospace", fontSize: 22, fontWeight: 700, color: t.ac, opacity: 0.8, minWidth: 34 }}>{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 style={{ fontSize: 17, fontWeight: 700, color: t.tx, marginBottom: 6 }}>{s.t}</h3>
                      <p style={{ fontSize: 15, color: t.txM, lineHeight: 1.7 }}>{s.d}</p>
                    </div>
                  </FadeIn>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      </>)}

      <section style={{ padding: "100px 24px", background: t.bg2, borderTop: `1px solid ${t.brd}` }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <FadeIn><Eyebrow>// FAQ</Eyebrow></FadeIn>
          <FadeIn delay={0.06}><H2 mb={40}>{isStory ? "Common questions" : `${svc.name}: common questions`}</H2></FadeIn>
          <FaqList faqs={svc.faqs} />
        </div>
      </section>

      {near && (
        <section style={{ padding: "72px 24px", background: t.bg, borderTop: `1px solid ${t.brd}` }}>
          <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
            <FadeIn><Eyebrow>// Areas we serve</Eyebrow></FadeIn>
            <FadeIn delay={0.06}><H2 mb={18}>{`Looking for ${near} near you?`}</H2></FadeIn>
            <FadeIn delay={0.1}>
              <p style={{ fontSize: 15.5, color: t.txM, lineHeight: 1.8 }}>
                Decypher Lab works with businesses across Bengaluru, including {LOCALITIES.slice(0, -1).join(", ")} and {LOCALITIES[LOCALITIES.length - 1]}. We meet in person
                in South Bengaluru and work remotely with clients across India, with calls, WhatsApp updates and shared previews at every stage.
              </p>
            </FadeIn>
          </div>
        </section>
      )}

      <section style={{ padding: "100px 24px", background: t.bg, borderTop: `1px solid ${t.brd}` }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn><Eyebrow>// Related</Eyebrow></FadeIn>
          <FadeIn delay={0.06}><H2 mb={40}>Other ways we can help</H2></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
            {related.map((r, i) => {
              const Icon = ICONS[r.icon];
              return (
                <FadeIn key={r.slug} delay={i * 0.1} dir="scale">
                  <a href={r.path} style={{ display: "block", textDecoration: "none", height: "100%" }}>
                    <Card style={{ background: t.bg2 }}>
                      <div style={{
                        width: 52, height: 52, borderRadius: 14, marginBottom: 20,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: t.ac, background: t.acS, border: `1px solid ${t.acSB}`,
                      }}><Icon size={26} strokeWidth={1.5} /></div>
                      <h3 style={{ fontSize: 19, fontWeight: 700, marginBottom: 10, color: t.tx }}>{r.name}</h3>
                      <p style={{ fontSize: 14.5, color: t.txM, lineHeight: 1.72, marginBottom: 18 }}>{r.cardDesc}</p>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600, color: t.ac }}>
                        Learn more <ArrowRight size={13} />
                      </span>
                    </Card>
                  </a>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

/* ══════════════════ HUB PAGES (services, industries, case studies, guides) ══════════════════ */
export function HubPage({ hub }) {
  const items = hub.items();
  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: hub.name }]}
        eyebrow={hub.eyebrow}
        lead={hub.lead}
        accent={hub.accent}
        answer={hub.answer}
        primary={{ label: "Get a fixed quote on WhatsApp", href: waLink(hub.name) }}
        secondary={{ label: "See our work", href: "/work" }}
      />
      <section style={{ padding: "100px 24px", background: t.bg2, borderTop: `1px solid ${t.brd}` }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
            {items.map((r, i) => {
              const Icon = ICONS[r.icon] || Layers;
              return (
                <FadeIn key={r.slug} delay={Math.min(i, 6) * 0.06} dir="scale">
                  <a href={r.path} style={{ display: "block", textDecoration: "none", height: "100%" }}>
                    <Card style={{ background: t.bg }}>
                      <div style={{
                        width: 52, height: 52, borderRadius: 14, marginBottom: 20,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: t.ac, background: t.acS, border: `1px solid ${t.acSB}`,
                      }}><Icon size={26} strokeWidth={1.5} /></div>
                      <h2 style={{ fontSize: 19, fontWeight: 700, marginBottom: 10, color: t.tx }}>{r.name}</h2>
                      <p style={{ fontSize: 14.5, color: t.txM, lineHeight: 1.72, marginBottom: 18 }}>{r.cardDesc}</p>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600, color: t.ac }}>
                        Read more <ArrowRight size={13} />
                      </span>
                    </Card>
                  </a>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

/* ══════════════════ ABOUT PAGE ══════════════════ */
export function AboutPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="// About"
        lead="A Bangalore studio building"
        accent="digital systems that work"
        answer={ABOUT.answer}
        primary={{ label: "Talk to us on WhatsApp", href: WA_URL }}
        secondary={{ label: "View our work", href: "/#work" }}
      />

      <section style={{ padding: "100px 24px", background: t.bg2, borderTop: `1px solid ${t.brd}`, borderBottom: `1px solid ${t.brd}` }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
          {ABOUT.blocks.map((b, i) => (
            <FadeIn key={b.t} delay={i * 0.08} dir="scale">
              <Card style={{ background: t.bg }}>
                <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12, color: t.tx, letterSpacing: "-0.01em" }}>{b.t}</h2>
                <p style={{ fontSize: 15, color: t.txM, lineHeight: 1.78 }}>{b.d}</p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </section>

      <section style={{ position: "relative", padding: "100px 24px", background: t.bg, overflow: "hidden" }}>
        <FloatingOrbs dark />
        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <FadeIn><Eyebrow>// Services</Eyebrow></FadeIn>
          <FadeIn delay={0.06}><H2 mb={40}>What we build</H2></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
            {SERVICES.map((s, i) => {
              const Icon = ICONS[s.icon];
              return (
                <FadeIn key={s.slug} delay={i * 0.08} dir="scale">
                  <a href={s.path} style={{ display: "block", textDecoration: "none", height: "100%" }}>
                    <Card style={{ background: t.bg2 }}>
                      <div style={{
                        width: 48, height: 48, borderRadius: 14, marginBottom: 18,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: t.ac, background: t.acS, border: `1px solid ${t.acSB}`,
                      }}><Icon size={24} strokeWidth={1.5} /></div>
                      <h3 style={{ fontSize: 18, fontWeight: 700, color: t.tx, marginBottom: 8 }}>{s.name}</h3>
                      <p style={{ fontSize: 14, color: t.txM, lineHeight: 1.7 }}>{s.cardDesc}</p>
                    </Card>
                  </a>
                </FadeIn>
              );
            })}
          </div>
          <FadeIn delay={0.2}>
            <p style={{ marginTop: 56, fontSize: 15, color: t.txM, lineHeight: 1.9 }}>
              Based in {LOC}. Email <a href={`mailto:${EMAIL}`} style={{ color: t.ac }}>{EMAIL}</a> or call/WhatsApp <a href={`tel:${PHONE.replace(/\s/g, "")}`} style={{ color: t.ac }}>{PHONE}</a>.
            </p>
          </FadeIn>
        </div>
      </section>
    </PageShell>
  );
}

/* ══════════════════ WORK / PORTFOLIO PAGE ══════════════════ */
export function WorkPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Work" }]}
        eyebrow="// Portfolio"
        lead="Live projects, from websites"
        accent="to SaaS, ERP and AI"
        answer={WORK.answer}
        primary={{ label: "Start your project on WhatsApp", href: WA_URL }}
        secondary={{ label: "Our services", href: "/#services" }}
      />
      <WebsiteGrid t={t} />
      <SoftwareShowcase t={t} />
      <GrowthSection t={t} />
    </PageShell>
  );
}

/* ══════════════════ 404 ══════════════════ */
/* ══════════════════ CONTACT PAGE ══════════════════ */
export function ContactPage() {
  const ways = [
    { t: "WhatsApp", d: "Fastest: tell us what you need and we reply the same day.", label: PHONE, href: WA_URL },
    { t: "Call", d: "Mon to Sat, 10 am to 7 pm.", label: PHONE, href: `tel:${PHONE.replace(/\s/g, "")}` },
    { t: "Email", d: "For briefs, documents and requirements.", label: EMAIL, href: `mailto:${EMAIL}` },
    { t: "Brochure", d: "Services, process and recent work in one PDF.", label: "Download (PDF)", href: "/decypher-lab-brochure.pdf" },
  ];
  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="// Contact"
        lead="Tell us what"
        accent="you want to build"
        answer={CONTACT.answer}
        primary={{ label: "Message us on WhatsApp", href: WA_URL }}
        secondary={{ label: "See our work", href: "/work" }}
      />
      <section style={{ padding: "80px 24px", background: t.bg2, borderTop: `1px solid ${t.brd}` }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
          {ways.map((w) => (
            <a key={w.t} href={w.href} {...(w.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})} style={{ display: "block", textDecoration: "none", height: "100%" }}>
              <Card style={{ background: t.bg }}>
                <h2 style={{ fontSize: 19, fontWeight: 700, marginBottom: 8, color: t.tx }}>{w.t}</h2>
                <p style={{ fontSize: 14.5, color: t.txM, lineHeight: 1.7, marginBottom: 14 }}>{w.d}</p>
                <span style={{ fontSize: 14, fontWeight: 600, color: t.ac }}>{w.label}</span>
              </Card>
            </a>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

/* ══════════════════ PRIVACY POLICY ══════════════════ */
export function PrivacyPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
        eyebrow="// Privacy"
        lead="Privacy policy,"
        accent="in plain language"
        byline={`Last updated ${PRIVACY.updated}`}
        answer={PRIVACY.answer}
        primary={{ label: "Ask us on WhatsApp", href: WA_URL }}
        secondary={{ label: "Back to home", href: "/" }}
      />
      <section style={{ padding: "80px 24px", background: t.bg2, borderTop: `1px solid ${t.brd}` }}>
        <div style={{ maxWidth: 820, margin: "0 auto", display: "flex", flexDirection: "column", gap: 34 }}>
          {PRIVACY.blocks.map((b) => (
            <div key={b.t}>
              <h2 style={{ fontSize: 21, fontWeight: 700, marginBottom: 10, color: t.tx, letterSpacing: "-0.01em" }}>{b.t}</h2>
              <p style={{ fontSize: 15.5, color: t.txM, lineHeight: 1.8 }}>{b.d}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

export function NotFoundPage() {
  return (
    <PageShell>
      <section style={{ position: "relative", padding: "200px 24px 140px", background: t.bg, overflow: "hidden", textAlign: "center" }}>
        <FloatingOrbs dark />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 640, margin: "0 auto" }}>
          <Eyebrow>// 404</Eyebrow>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 64px)", fontWeight: 800, letterSpacing: "-0.04em", color: t.tx, marginBottom: 20 }}>
            Page not <span style={{ color: t.ac }}>found</span>
          </h1>
          <p style={{ fontSize: 17, color: t.txM, lineHeight: 1.8, marginBottom: 32 }}>
            The page you are looking for does not exist or has moved. Head back home or explore our services.
          </p>
          <a href="/" style={{ background: t.ac, color: "#fff", padding: "14px 30px", borderRadius: 12, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>Back to home</a>
        </div>
      </section>
    </PageShell>
  );
}
