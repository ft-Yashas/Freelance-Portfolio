# Decypher Lab: SEO / AEO / GEO / AIXO / SXO work log

## Update 2026-12-01 (later): light/dark theme, centred rail, brochure

- **Theme:** every colour is a CSS variable in `src/index.css`. `:root` holds light (the default) and `:root[data-theme="dark"]` holds dark. `getTheme()` in `shared.jsx` returns `var(--…)` strings. The header button `ThemeToggle` sets `data-theme` and saves the choice in `localStorage.theme`. An inline script in `index.html` applies a saved "dark" before first paint, so there is no flash and no hydration mismatch.
  - `.light-only` and `.dark-only` show the matching logo: `public/logo-dark.svg` (dark text) or `public/logo.svg` (white text).
  - In light mode the hero shader is inverted with `--shader-filter`.
  - **New colours:** add both a light and a dark value in `index.css`, never a hex code in a component.
- **Tailwind gotcha:** the global `* { margin: 0; padding: 0 }` in `index.css` is unlayered, so Tailwind `m-*`, `p-*`, `mx-auto` and `space-*` utilities do nothing. Use inline styles for spacing. `FocusRail` and `SocialConnect` were fixed this way.
- **Brochure:** `public/decypher-lab-brochure.pdf` (white theme). Its source and outreach scripts are in `D:\Decypher Lab\brochure\`. Re-render it with Playwright `page.pdf` from `brochure.html`.

## Update 2026-12-01: portfolio expansion + SEO/AEO/GEO + software (committed and pushed to `main`)

The earlier 2026-10-23 work below was committed together with this update.

- **New website projects:** Scholar'sEdge Academy, DeviSiddhiDatryai, Kala Kriti (mykalakriti.com) and Well Fed by Soundarya. All are in `WEB_PROJECTS` in `src/site/data.js` and feed the home FocusRail and the `/work` grid.
- **New "Software & AI" section** (`#software`, in `SoftwareShowcase` in `src/site/sections.jsx`): Kalpion (public repo linked), IFQM Moments (private repo, so no code link) and Vantage ERP (internal, no public URL). The Vantage screenshot came from a local run on an in-memory PGlite database with a demo admin, so it shows no real data. Facts and figures come from the repos and code and are not invented.
- **New "SEO · AEO · GEO · Digital Marketing" section** (`#growth`, `GrowthSection`): four pillars, plus the clients we currently rank and market (Scholar'sEdge, DeviSiddhiDatryai), plus a "free Google + AI visibility check" WhatsApp CTA.
- **New pages:** `/work`, `/services/custom-software` and `/services/seo-aeo-geo`. Services now total 6. `NAV` items with `top: true` appear in the desktop header.
- **Screenshots:** 1440x810 Playwright captures saved in `_originals/` (gitignored) and converted by `scripts/optimize-images.mjs` to `src/assets/*.webp`. Image imports live in `src/site/images.js`.
- **SEO:** new home title and description, expanded `knowsAbout`, a portfolio `ItemList` schema (home and /work), and CollectionPage schema on /work. `robots.txt` now names about 25 search and AI crawlers. `llms.txt` was rewritten with every project. The sitemap now has 9 URLs.
- **IndexNow:** the key file is `public/c6dd5acad4aa8abd1177da230557d0ed.txt`. After each deploy, POST the URLs to `https://api.indexnow.org/indexnow` with that key. This notifies Bing, Yandex, Seznam, Naver and Yep.
- **Hero:** the H1 wrap bug is fixed (the inner BlurTexts use `display: inline`). The subtitle now mentions software and SEO/AEO/GEO, and a "Live work" proof line links to /work.
- **Still the owner's decision:** the stats (98% and 3x) and the three testimonials remain unverified, as noted in section 4.5 below.


Session date: 2026-10-23. Project: `D:\Decypher Lab\decypher-portfolio` (Vite + React 19, deployed on Vercel at https://www.decypherlab.in/).

Use this file to resume the work in a new session. **Nothing below has been committed or deployed yet.**

---

## 1. Audit findings (start of session)

- The live site served an 805-byte shell: `<title>` only, an empty `<div id="root">`, no meta description, canonical, OG or JSON-LD.
- `/robots.txt`, `/sitemap.xml`, `/llms.txt` returned 404 on the live site.
- Local, uncommitted work already had meta tags, 3 JSON-LD blocks, robots, sitemap and llms.txt, but used the apex host `decypherlab.in`. The apex 307-redirects to `www`, so the canonical was wrong.
- `og-image.png` was referenced everywhere but did not exist.
- Portfolio images were 2.4 to 3.6 MB PNGs. The JS bundle was about 900 KB because of three.js.
- The page was a client-rendered SPA with a single URL.
- `llms.txt` had an encoding bug ("caf�").

## 2. What was done

### Canonical host
Everything uses `https://www.decypherlab.in`. `vercel.json` adds a permanent redirect from the apex `decypherlab.in` to `www`, plus security headers and immutable caching for `/assets/*`.

### Prerendering (no browser needed, works on Vercel)
- `npm run build` = `vite build` -> `vite build --ssr src/entry-server.jsx --outDir dist-ssr` -> `node scripts/prerender.mjs`.
- `scripts/prerender.mjs` renders each route with `renderToString`, injects the per-page head (title, description, canonical, OG, Twitter, JSON-LD) between the `<!--seo:start-->` and `<!--seo:end-->` markers in `index.html`, writes `dist/<route>/index.html`, `dist/404.html` (noindex), and `sitemap.xml` (also copied to `public/sitemap.xml`).
- `src/main.jsx` uses `hydrateRoot` when the root has prerendered content, and `createRoot` in dev.
- Verified: raw HTML has full content, one H1 per page, correct canonicals, 3 JSON-LD blocks on the home and service pages. No console or hydration warnings.

### New file structure
- `src/site/data.js` is the single source of truth: constants, FAQs, services, About content, ROUTES, and `buildHead()` / schema builders. Plain JS so Node can import it.
- `src/site/shared.jsx` holds the theme, BlurText, FadeIn, backgrounds, icons, `SiteLink`, Navbar, CTA, Footer, WhatsAppFab and PageShell. All were moved out of `App.jsx`.
- `src/site/pages.jsx` holds `ServicePage`, `AboutPage` and `NotFoundPage`.
- `src/site/router.jsx` maps a pathname to a page. `src/entry-server.jsx` is the SSR entry.
- `src/App.jsx` is now the home page only. Service cards link to the service pages, a crawlable `sr-only` project list was added, and the WebGL shader is lazy-loaded.

### New pages (same dark/red/Sora theme, framer-motion fades)
- `/services/website-development`
- `/services/mobile-app-development`
- `/services/ai-automation`
- `/services/website-redesign`
- `/about`
- `404.html`

Each service page has an answer-first intro, a "what's included" grid, who it's for, the approach, its own FAQ (with FAQPage schema), related-service links, and Service + BreadcrumbList schema. Footer and nav link to all pages.

### Performance
- Images converted to WebP with `scripts/optimize-images.mjs` (sharp). Sources are kept in `_originals/` (gitignored). About 12 MB became about 260 KB.
- Main JS bundle went from 896 KB to 427 KB. The three.js shader chunk (about 500 KB) loads 400 ms after mount, only at 768 px or wider and only without `prefers-reduced-motion`. Mobile gets a static red radial glow instead.
- Rail images use `loading="lazy"` and descriptive alt text.
- Removed unused `react.svg` and `vite.svg` from `src/assets`.

### Static files (all in `public/`)
- `robots.txt`: allows all crawlers, with an explicit list of AI crawlers, and `Sitemap: https://www.decypherlab.in/sitemap.xml`.
- `llms.txt`: re-saved as UTF-8, with the studio summary, service and page links, work and contact.
- `sitemap.xml`: 6 URLs, generated by the build.
- `og-image.png`: 1200x630, made with Playwright from an HTML template.

## 3. Verification done (Playwright, local static server)
- Curl of the built HTML: titles, canonicals, robots meta, JSON-LD counts and H1 counts are correct. No `https://decypherlab.in` (non-www) remains in the page HTML.
- Home at 1440 px: renders, no console warnings. Service page full-page screenshot matches the site theme. Mobile 390 px: no horizontal overflow, shader not loaded, service links present.
- ESLint on the new code: 6 errors. They are unused-variable flags (`t` params already present in `App.jsx`, and `motion` that eslint does not see as used in JSX) and a react-refresh rule on `shared.jsx` exporting `getTheme`. None affect the build.

## 4. Not yet done / pending

1. **Commit and deploy.** Nothing is committed. Git status: modified `.gitignore`, `index.html`, `package.json`, `package-lock.json`, `src/App.jsx`, `src/main.jsx`, `focus-rail.jsx`. Deleted old PNG/JPG/SVG assets. New: `scripts/`, `src/site/`, `src/entry-server.jsx`, `vercel.json`, the `public/` files, and the `.webp` assets. Suggested: make a branch, commit, push, let Vercel deploy.
2. **After deploy, verify live:** `curl` the 3 files (`/robots.txt`, `/sitemap.xml`, `/llms.txt`), check `https://decypherlab.in/` redirects with a 308 to `www`, and open one service page URL directly.
3. **Search Console + Bing Webmaster:** verify the site, submit `https://www.decypherlab.in/sitemap.xml`, enable IndexNow on Bing.
4. **Google Business Profile** (no office, so a service-area business):
   - Choose "I deliver goods and services to my customers" with no storefront.
   - Enter the real address and hide it, then set the service area (Bangalore and India).
   - Categories: "Web designer" or "Software company" as primary, others secondary.
   - Add website, phone, services, description.
   - Verify (usually video verification for service-area businesses), then add photos and ask for real reviews.
   - GBP does not take sitemap, robots or llms files.
5. **Unverified homepage claims (owner decision, left untouched):** the stats (15+ projects, 98% satisfaction, 3x growth), the three named testimonials with specific percentages, and three of four portfolio links that are visibly sample sites (`...-sample-single-html-file.vercel.app`). Recommended: replace them with real figures or label the sample work as concept projects. Do not add `Review` schema unless the testimonials are genuine.
6. **Content that needs owner input:** pricing ranges, a named founder (for Person schema and E-E-A-T), real case studies with metrics, guide or blog posts. Service pages deliberately contain no prices or invented numbers.
7. **Off-site entity building:** LinkedIn company page, Clutch, GoodFirms, Justdial and similar directories, and add each URL to `sameAs` in `orgSchema()` in `src/site/data.js` (currently Instagram only).
8. **Analytics:** none installed. Suggested GA4 or Plausible plus Microsoft Clarity, with click events on WhatsApp, email and phone.
9. **Known cosmetic issue, pre-existing:** on desktop the home H1 wraps awkwardly ("that" sits on its own line) because of `BlurText`'s `inline-flex flex-wrap` layout.
10. **Optional cleanups:** the unused components `portfolio-hero.jsx`, `portfolio-and-image-gallery.jsx`, `liquid-glass-button.jsx` and `badge.jsx`, plus the unused assets `portfolio-bg.jpg` and `hero.png`, are not imported anywhere. Stray files `npx` (empty), `seed.spec.ts` and `specs/` are not part of the site.

## 5. How to work on this

- Edit text, FAQs, services, About copy, meta titles and descriptions, and schema in `src/site/data.js`. Rebuild with `npm run build`.
- To add a page: add its data and a `ROUTES` entry in `data.js`, then a case in `src/site/router.jsx` (and a component in `pages.jsx` if the layout is new). The build prerenders it and adds it to the sitemap automatically. Add it to `public/llms.txt` by hand.
- Preview the built output: serve `dist/` with any static server that maps `/path` to `/path/index.html` and falls back to `404.html`. `vite preview` also works for a quick look.
- To re-optimise images: put the originals in `_originals/`, edit `scripts/optimize-images.mjs`, run `node scripts/optimize-images.mjs`.
- Windows/shell note: long bash heredocs containing quotes failed in this environment. Write multi-line files with the Write tool instead.

## 6. Key facts
- Contact: hello@decypherlab.in, +91 7975495881 (WhatsApp), Instagram `decypherlab`. Location: Bangalore, remote-first, no public office. Studio started 2025.
- Contact form uses Web3Forms (public access key in `App.jsx`, which is how that service is designed to work).
- Related memory notes: `scholarsedge_*` and `soundarya_website_project.md` are separate projects and not related to this one.

## 2026-12-02: industry, solution, case-study and guide pages
- Added 16 prerendered pages, defined in `src/site/landing.js` and rendered by the shared `ServicePage` layout:
  - industries: `/websites-for/{cafes-restaurants, gyms-fitness-studios, salons-makeup-artists, dietitians-health-coaches, coaching-centres, clinics-doctors}`
  - solutions: `/services/{coaching-institute-management-software, saas-mvp-development, ai-computer-vision-development}`
  - case studies: `/case-studies/{kalpion, vantage-erp, ifqm-moments, scholarsedge-academy}`
  - guides: `/guides/{app-development-cost-india, website-cost-bangalore, get-recommended-by-chatgpt}`
- Schema: Service (industries and solutions) or Article (case studies and guides), plus BreadcrumbList and FAQPage on every page.
- Internal links: footer columns for Industries and Case studies & guides; "Read case study" buttons on the software projects; proof-link chips on pages.
- The mobile-app page is retitled "App Development Company in Bangalore: Android & Web Apps". It still says iOS isn't a current focus.
- No prices on any page. Cost guides explain cost drivers only. Case studies use only facts already on the site (no invented results).
- To add a page of this kind: add an entry to the right array in `landing.js`; routes, sitemap and schema follow automatically. Add it to `public/llms.txt` by hand.

## 2026-12-02 (later): full SEO/AEO/GEO pass
- Every title is now 51-65 characters and every description 136-160, so Google shows them in full.
- The homepage H1 now opens with "Website, app & software development company in Bangalore".
- Added 4 hub pages: `/services`, `/industries`, `/case-studies`, `/guides`. They use CollectionPage + ItemList + BreadcrumbList schema. Every breadcrumb now points to a real hub page instead of a `#` anchor, and the footer column headings link to the hubs.
- Added a project screenshot to each service, industry, case-study and guide page. The files are in `public/screens/*.webp`, with 1200x630 social images for each page in `public/og/*.jpg`. Pages now have a per-page `og:image`, schema `image` and image-sitemap entries.
- Added an "Areas we serve" section with 14 Bengaluru localities to service and industry pages, and set `areaServed` to those localities in every Service and Organization schema.
- Each page has meta keywords, defined in `src/site/keywords.js`.
- The Organization schema now lists all 9 services in its `hasOfferCatalog` and has a wider `knowsAbout`.
- Added `/llms-full.txt`, generated by `scripts/prerender.mjs`: the full text of every page as Markdown, so AI assistants can read the whole site in one fetch. It is linked from `llms.txt` and `robots.txt`.
- Still needed from the owner (off-site, the biggest remaining GEO lever): Google Business Profile, Clutch, GoodFirms, LinkedIn, Justdial and Bing Places profiles, each added to `sameAs` in `orgSchema()`. Reviews. Search Console and Bing sitemap submission.

## 2026-12-03: Lighthouse-driven speed, accessibility and E-E-A-T pass
- Before (live, mobile): SEO 100 on every page. Performance home 61, service pages 48-52. LCP 5.9-7.5 s, CLS up to 0.21.
- After (local build, mobile): SEO 100, home 78-82, cafe page 82, Kalpion 81. CLS 0-0.001. Accessibility 100 on inner pages.
- Speed fixes:
  - Google Fonts load without blocking rendering (preload + `media=print` swap, with a noscript fallback).
  - GA4 loads 1.2 s after the page `load` event; queued events are still sent.
  - The hero answer paragraph (the LCP element) is no longer wrapped in a fade-in, on both inner pages and the homepage.
- Layout shift fixes:
  - FloatingOrbs: framer's x/y animation was dropping the centring `translate`. The translate now lives on an outer wrapper.
  - Metric-matched fallback fonts in `src/index.css` ("Sora Fallback" = Arial, "JetBrains Mono Fallback" = Courier New). The values were measured from the font files with fontTools, so text no longer reflows when the web fonts arrive.
  - Logo `<img>` elements now have explicit width and height.
- Accessibility:
  - `<li>` elements now sit directly inside `<ul>`/`<ol>`, with FadeIn moved inside each `<li>`.
  - Proof-link chips use dark text, since red on pink failed contrast.
- Not changed (owner's brand): the white-on-#fe2d2d buttons are about 3.6:1 contrast. A darker red such as #d91c1c would pass.
- E-E-A-T:
  - The founder, "Yashas R", is now visible on `/about` ("Who runs it").
  - The founder is a `Person` in the Organization schema (`founder`) and is the `author` of every case study and guide (Article schema).
  - Case studies and guides now carry the byline "By Yashas R, Founder, Decypher Lab · Updated 3 Dec 2026".
  - A founder photo will be added when the owner supplies one: Person `image` plus a photo on `/about`.

## 2026-12-03: AI-search (GEO/AEO) audit
- Crawler access test: all 14 search and AI user agents get HTTP 200 with the full page text (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Googlebot, bingbot, meta-externalagent, Applebot, CCBot). `llms.txt` and `llms-full.txt` both return 200 as text/plain.
- Google baseline (gl=in): "Decypher Lab" and "Decypher Lab Bangalore" rank #1. The six non-brand target queries are not yet in the top 20; the pages were only indexed on 2 Dec. Justdial and SoftwareSuggest appear in the results for these queries, so those listings are worth getting.
- **Entity problem:** Google's AI Overview for "Decypher Lab" and "what does Decypher Lab do" describes **Decipher Labs Limited** instead (a BSE-listed Hyderabad pharma/IT company with a SEBI enforcement order). Fixes:
  - a homepage FAQ "Is Decypher Lab the same as Decipher Labs Limited?" (also in FAQPage schema)
  - an About block "Not to be confused with"
  - Organization `disambiguatingDescription` and `alternateName`
  - a disambiguation line in `llms.txt`
  - The lasting fix is consistent off-site entity signals: the verified Google Business Profile, a LinkedIn company page, Crunchbase, Clutch and GoodFirms, all using the same description, all in `sameAs`.
- Guides now have a "By the numbers" section. Each figure was checked against its primary source; one figure that could not be verified on its source page was dropped. The figures are also included in `llms-full.txt`.
- Re-run the baseline monthly: the same 8 queries in Google, plus ChatGPT and Perplexity, 3 runs each.

## 2026-12-03: GEO content pass (comparison tables and key takeaways)
- Added comparison tables (real HTML `<table>`, row/column headers, scrollable on mobile; also written out as Markdown tables in llms-full.txt):
  - SEO vs AEO vs GEO (`/services/seo-aeo-geo`)
  - Custom ERP vs off-the-shelf (institute ERP page)
  - Own website vs aggregator app vs Instagram (cafes)
  - Web app vs Android vs iOS (app cost guide)
  - Website types and timelines (website cost guide)
  - AI crawlers and their purposes (ChatGPT guide)
- Added "Key takeaways" boxes (3 standalone sentences each) on the SEO/AEO/GEO page and the 3 guides.
- Every fact is checkable: store fees from Google and Apple; crawler purposes from vendor documentation; timelines consistent with the site's existing claims. No invented results or prices.
- Biggest remaining GEO gaps (need the owner):
  1. Price ranges on the cost guides. "How much" queries get answered with numbers, and pages without numbers are rarely cited. This is the owner's call.
  2. First-party results data from clients (enquiries, rankings, time saved).
  3. Off-site mentions: Clutch, GoodFirms, LinkedIn, Google reviews.

## 2026-12-03: owner-directed fixes after all audits
- **Kalpion source code removed from the site (owner order):** the "View code" button and its code path, the GitHub links on the Kalpion case study and the SaaS page, the FAQ mentions, the SoftwareSourceCode schema and the llms.txt source line. Verified that no "IFQM-QCMS" / "View code" string remains in `dist/`. **Never re-add it.**
- **Trust:**
  - Homepage stats: "98% satisfaction" and "3x growth" replaced with verifiable figures (3 SaaS/ERP/AI systems in production, 2 clients we rank on Google & AI, 24h quote turnaround).
  - The testimonials attributed to the sample brands (Fitness Yard, Brewhouse, Nuvora) were replaced with a factual "Recent client work" carousel (Scholar'sEdge, DeviSiddhiDatryai, IFQM, Kala Kriti).
  - The 3 sample sites are now labelled "(Concept)" / "Concept design".
- **New pages (35 URLs in total now):**
  - `/contact` (ContactPage)
  - `/web-design-jp-nagar-jayanagar` (the single home-turf local page, with Scholar'sEdge as local proof)
  - 3 guides: `/guides/coaching-institute-erp-features`, `/guides/cafe-website-vs-zomato-swiggy`, `/guides/how-to-choose-web-development-company-bangalore`. Each has takeaways, a comparison table, FAQs, the founder byline and a screenshot. They are defined in `src/site/landing-more.js`.
- Earlier the same day: privacy policy, SVGO logos, 640w srcset, a JPG share image, per-page lastmod, a PNG logo ImageObject, software entities on the case studies, NAP consistency, H1 spacing for text extractors.

## 2026-12-03: blog launched (3 long-form posts)
- `/blog` hub (CollectionPage). Posts are defined in `src/site/landing-blog.js` (kind `blog`) and rendered by ServicePage's new `sections` article body, with a mid-article WhatsApp CTA. Schema: BlogPosting (Person author, datePublished, wordCount, articleSection), BreadcrumbList and FAQPage. Linked from the NAV ("BLOG"), the footer, llms.txt and llms-full.txt.
  - `/blog/google-business-profile-checklist-bengaluru`: about 2,000 words. Facts checked on Google Business Profile Help (answers 7091, 3038177, 3474122).
  - `/blog/how-to-increase-admissions-coaching-institute`: about 1,730 words. CCPA coaching guidelines checked on the PIB press release (PRID 2073013).
  - `/blog/gym-management-app-features`: about 1,740 words. Store fees from Google and Apple.
- Every post has: an answer-first intro, 3 key takeaways, 8–12 question-style H2s, a comparison table, sourced stats, 4 FAQs, the founder byline and a screenshot.
- Content tool: no filler or AI patterns (quality 74–79). The gym post's "low-density" flag comes from its checklist-style lists.
- Rule for future posts: one search intent per post, at least 1,500 words of real substance, every external fact verified on a primary source before publishing, no prices (owner decision pending), never show Kalpion code.
