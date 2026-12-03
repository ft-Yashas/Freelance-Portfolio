import { EXTRA_PAGES, INDUSTRIES, SOLUTIONS, CASE_STUDIES, GUIDES, KIND_CRUMB, LOCAL_PAGES, BLOGS } from "./landing.js";
import { KEYWORDS, LOCALITIES } from "./keywords.js";
export { KEYWORDS, LOCALITIES };
/* Single source of truth for site content + SEO metadata.
   Plain JS (no JSX) so both the React app and the Node prerender script can import it. */

export const SITE = "https://www.decypherlab.in";
export const WA = "917975495881";
export const WA_URL = `https://wa.me/${WA}?text=${encodeURIComponent("Hi! I'm interested in working with Decypher Lab. Let's discuss my project.")}`;
export const EMAIL = "hello@decypherlab.in";
export const PHONE = "+91 7975495881";
export const INSTA = "https://www.instagram.com/decypherlab/";
export const LOC = "Bangalore, India";

export const ORG_ID = `${SITE}/#organization`;
export const WEBSITE_ID = `${SITE}/#website`;
export const LASTMOD = "2026-12-03";
export const UPDATED_LABEL = "3 Dec 2026";
export const FOUNDER = { name: "Yashas R", role: "Founder, Decypher Lab" };
const PERSON_ID = "https://www.decypherlab.in/about#founder";

// `top: true` items also appear in the desktop header bar.
export const NAV = [
  { l: "HOME", h: "/" },
  { l: "SERVICES", h: "/#services", top: true },
  { l: "WORK", h: "/work", top: true },
  { l: "SOFTWARE", h: "/#software", top: true },
  { l: "SEO · AEO · GEO", h: "/#growth", top: true },
  { l: "PROCESS", h: "/#process" },
  { l: "ABOUT", h: "/about" },
  { l: "BLOG", h: "/blog" },
  { l: "FAQ", h: "/#faq" },
  { l: "CONTACT", h: "/#contact" },
];

export const waLink = (topic) =>
  `https://wa.me/${WA}?text=${encodeURIComponent(`Hi! I'm interested in working with Decypher Lab. Let's discuss my project about ${topic}.`)}`;

/* ══════════════ HOME PAGE DATA ══════════════ */
export const STATS = [
  { s: "15+", l: "Projects Delivered" },
  { s: "3", l: "SaaS, ERP & AI Systems in Production" },
  { s: "2", l: "Clients We Rank on Google & AI" },
  { s: "24h", l: "Quote Turnaround" },
];

export const STEPS = [
  { n: "01", t: "Understand", d: "We learn your business, goals, audience, and the real problems worth solving." },
  { n: "02", t: "Design", d: "We architect the experience — wireframes, UI design, and interactive prototypes." },
  { n: "03", t: "Build", d: "Clean, scalable code. We develop with performance and maintainability at the core." },
  { n: "04", t: "Launch", d: "Rigorous QA, deployment, and a smooth handover — your product goes live with confidence." },
  { n: "05", t: "Scale", d: "Ongoing iteration, analytics, and optimization to keep your growth compounding." },
];

export const TESTI = [
  { name: "Scholar'sEdge Academy", role: "Training institute, JP Nagar", text: "Admissions website with a page for each of its seven courses and WhatsApp demo booking, the Vantage ERP that runs its office, and ongoing SEO, AEO, GEO and marketing.", ini: "SE" },
  { name: "DeviSiddhiDatryai", role: "Vedic astrologer, Bangalore", text: "Lead-generation website in four languages that sends each visitor's concern straight into a WhatsApp chat, plus a ranking programme on Google and AI assistants.", ini: "DS" },
  { name: "IFQM", role: "Quality management institution", text: "IFQM Moments, a face-recognition event photo finder load-tested for 1,000 simultaneous arrivals, and Kalpion, a multi-tenant ideation SaaS with AI scoring in seven Indian languages.", ini: "IF" },
  { name: "Kala Kriti", role: "Handmade art brand", text: "A storefront for custom devotional paintings finished with 24K gold, with an 11-collection gallery and one-tap WhatsApp ordering for pan-India commissions.", ini: "KK" },
];

/* ══════════════ PORTFOLIO: WEBSITES ══════════════
   `img` is a key into src/site/images.js (kept separate so Node can import this file). */
export const WEB_PROJECTS = [
  {
    img: "scholarsedge", title: "Scholar'sEdge Academy", cat: "EdTech Website · SEO + AEO + GEO + Marketing", accent: "#0E5E4A",
    link: "https://scholarsedgeacademy.in/",
    desc: "Admissions website for a career training institute in JP Nagar, Bangalore: a two-tap course finder, a page for each of its seven courses, WhatsApp demo booking and structured data on every course. We run its ongoing SEO, AEO, GEO and digital marketing, and its live fees feed the Vantage ERP we built for the academy.",
    tags: ["Lead generation", "Course schema", "Local SEO", "AI search"],
  },
  {
    img: "devisiddhidatryai", title: "DeviSiddhiDatryai", cat: "Astrology Website · SEO + AEO + GEO", accent: "#7A1630",
    link: "https://devisiddhidatryai.com/",
    desc: "A lead-generation website for a Bangalore Vedic astrologer with 20+ years of practice. Visitors tap their concern (marriage, career, money) and land straight in a WhatsApp chat. Bookings run by video, audio or in person, in four languages, with a blog. We run its ranking programme on Google and on AI assistants such as ChatGPT and Perplexity.",
    tags: ["WhatsApp funnels", "4 languages", "Blog", "AI search"],
  },
  {
    img: "mykalakriti", title: "Kala Kriti", cat: "Handmade Art Brand · Showcase & Custom Orders", accent: "#C9A227",
    link: "https://www.mykalakriti.com/",
    desc: "A premium, multilingual storefront for custom handmade devotional paintings finished with 24K gold plating. A filterable gallery covers 11 collections (Ganesha, Krishna, Lakshmi, Shiva and more), each painting shows its size and making time, and one-tap WhatsApp and call buttons turn browsers into custom commissions with pan-India delivery.",
    tags: ["Gallery filters", "Multilingual", "WhatsApp ordering", "Brand design"],
  },
  {
    img: "soundarya", title: "Well Fed by Soundarya", cat: "Dietitian Website · Healthcare", accent: "#1F5C3A",
    link: "https://well-fed-by-soundarya.vercel.app/",
    desc: "A conversion-first website for a Bengaluru dietitian whose plans start from the food you already eat. It has programmes for PCOS, diabetes, gut health and pregnancy, open pricing, answer-first copy for search and AI engines, and a free 15-minute call booking flow. It is built on Vercel for fast loading.",
    tags: ["Booking funnel", "Open pricing", "Healthcare SEO", "Vercel"],
  },
  {
    img: "jaideep", title: "Jaideep Enterprises", cat: "Brass Manufacturing & Export Website", accent: "#C9A227",
    link: "https://jaideepenterprises.com/",
    desc: "A premium B2B industrial website for a 22+ year precision brass components manufacturer. It is built to establish export credibility, show manufacturing capability, and turn distributor enquiries into qualified leads.",
    tags: ["B2B", "Export", "Lead capture"],
  },
  {
    img: "gym", title: "Gym Website (Concept)", cat: "Concept design · Gym & Fitness Website", accent: "#E84C3D",
    link: "https://gym-site-sample-single0html-file.vercel.app/",
    desc: "A concept design showing what we build for gyms: class bookings, trainer profiles and membership plans, built to turn walk-ins into members.",
    tags: ["Bookings", "Memberships"],
  },
  {
    img: "cafe", title: "Café Ordering System (Concept)", cat: "Concept design · Café Ordering", accent: "#D4851F",
    link: "https://cafe-site-sample-single-html-file.vercel.app/",
    desc: "A concept design showing a direct ordering experience for a café: menu browsing, a cart and real-time order tracking.",
    tags: ["Ordering", "Cart"],
  },
  {
    img: "realestate", title: "Real Estate Platform (Concept)", cat: "Concept design · Real Estate Lead Engine", accent: "#2D8CF0",
    link: "https://real-estate-site-sample-single0html.vercel.app/",
    desc: "A concept design for a real estate advisory site that turns property browsers into qualified buyer enquiries.",
    tags: ["Real estate", "Lead engine"],
  },
];

/* ══════════════ PORTFOLIO: SOFTWARE & AI ══════════════ */
export const SOFTWARE_PROJECTS = [
  {
    img: "kalpion", caseStudy: "/case-studies/kalpion", title: "Kalpion", cat: "Multi-tenant SaaS · AI scoring", accent: "#D4A84B",
    link: "https://kalpion.ifqm.org.in/",
    desc: "An employee ideation platform for Indian MSMEs. Shop-floor staff submit improvement ideas from any phone in 7 Indian languages, AI scores every idea from 0 to 100 and checks for duplicates, and each idea is routed through the company's own approval chain with SLA timers. Savings are tracked per idea, with points and leaderboards to keep people contributing.",
    highlights: ["Separate database per tenant", "OpenAI / Gemini idea scoring", "187 API routes · 34 screens", "Razorpay billing · audit log", "Docker + GitHub Actions CI/CD"],
    stack: ["React", "Node.js", "Express", "MySQL", "OpenAI", "Gemini", "Docker"],
  },
  {
    img: "moments", caseStudy: "/case-studies/ifqm-moments", title: "IFQM Moments", cat: "Computer Vision · Face Recognition", accent: "#4F46E5",
    link: "https://moments.ifqm.org.in/signin",
    desc: "A face-matching photo finder for large events. Attendees take a 10-second live selfie and instantly see only the event photos they appear in, ready to download as a zip. Faces are indexed once with Amazon Rekognition, liveness detection blocks spoofed selfies, and the selfie itself is never stored.",
    highlights: ["AWS Rekognition + Face Liveness", "Background job queue (pg-boss)", "Event-day waiting room for traffic spikes", "Load-tested with 1,000 simultaneous arrivals", "Privacy-first, DPDP-aware design"],
    stack: ["React 19", "TypeScript", "Express 5", "PostgreSQL", "Prisma", "AWS", "Docker"],
  },
  {
    img: "vantage", caseStudy: "/case-studies/vantage-erp", title: "Vantage ERP", cat: "Custom ERP · Education", accent: "#1E3A8A",
    link: null,
    desc: "An internal ERP that runs Scholar'sEdge Academy day to day: admissions, fee instalments and receipts, QR check-in attendance, payroll with payslips, the income and expense books, leads and certificates. Course fees sync live from the academy's website, so a price change online shows up in the ERP automatically.",
    highlights: ["43-table PostgreSQL schema", "~110 API routes, role-based access", "Serverless on Vercel + Neon", "2FA, audit log, month-close locks", "PDF payslips & Excel exports"],
    stack: ["React", "Node.js", "PostgreSQL", "Neon", "Vercel", "zod"],
  },
];

/* ══════════════ SEO · AEO · GEO + DIGITAL MARKETING ══════════════ */
export const GROWTH_PILLARS = [
  { icon: "Search", k: "SEO", t: "Search Engine Optimization", d: "Technical SEO, Core Web Vitals, schema markup, local SEO and Google Business Profile, so you rank on Google for the searches that bring customers." },
  { icon: "MessageSquareText", k: "AEO", t: "Answer Engine Optimization", d: "Answer-first pages, FAQ and how-to content, and structured data that win featured snippets, People Also Ask boxes and voice answers." },
  { icon: "Bot", k: "GEO", t: "Generative Engine Optimization", d: "Getting your business cited and recommended by ChatGPT, Google AI Overviews, Gemini, Perplexity and Claude, using llms.txt, entity signals and AI-crawler access." },
  { icon: "Megaphone", k: "ADS", t: "Digital Marketing", d: "Content, social media, Google and Meta ads, WhatsApp funnels and conversion tracking, so the traffic you earn turns into enquiries you can measure." },
];

export const GROWTH_CLIENTS = [
  { img: "scholarsedge", title: "Scholar'sEdge Academy", link: "https://scholarsedgeacademy.in/", what: "Ranking a Bangalore training institute for course searches like \"data analytics course in JP Nagar\", with course schema, local SEO, blog content, AI-search readiness and performance marketing." },
  { img: "devisiddhidatryai", title: "DeviSiddhiDatryai", link: "https://devisiddhidatryai.com/", what: "Ranking an online astrologer for searches like \"astrologer in Bangalore\" on Google and in AI answers, with multilingual content, FAQ and Service schema, and AI-crawler-friendly pages." },
];

export const FAQS = [
  { q: "Is Decypher Lab the same as Decipher Labs Limited?", a: "No. Decypher Lab (spelled with a \"y\", website decypherlab.in) is a web and software studio in Bengaluru, founded in 2025 by Yashas R. It is a separate business with no connection to Decipher Labs Limited, the Hyderabad pharmaceutical and IT company listed on the BSE. Decypher Lab builds websites, custom software, ERPs, SaaS products and apps, and runs SEO, AEO and GEO for businesses across India." },
  { q: "What does Decypher Lab do?", a: "Decypher Lab is a Bangalore-based digital studio that builds conversion-focused websites, scalable custom software, ERPs, SaaS platforms, computer-vision and AI automation systems, and runs SEO, AEO, GEO and digital marketing for businesses across India." },
  { q: "What are SEO, AEO and GEO?", a: "SEO (Search Engine Optimization) gets your website ranking on Google and Bing. AEO (Answer Engine Optimization) structures your content so search engines show it as the direct answer, in featured snippets and voice results. GEO (Generative Engine Optimization) makes AI assistants such as ChatGPT, Gemini, Perplexity, Claude and Google AI Overviews cite and recommend your business. We do all three together." },
  { q: "Can you get my business recommended by ChatGPT and other AI tools?", a: "We make your business easy for AI systems to find, understand and cite: crawler access in robots.txt, an llms.txt file, clear entity and schema markup, answer-first pages and consistent mentions across the web. No one can guarantee an AI answer, but these are the signals AI search engines rely on, and we are applying them right now for Scholar'sEdge Academy and DeviSiddhiDatryai." },
  { q: "Do you build custom software, not just websites?", a: "Yes. We build scalable, high-performance software: multi-tenant SaaS (Kalpion, an AI-scored employee ideation platform), computer vision (IFQM Moments, a face-recognition photo finder on AWS) and ERPs (Vantage, which runs admissions, fees, attendance and payroll for Scholar'sEdge Academy)." },
  { q: "How much does a website cost?", a: "Cost depends on scope: a focused business website costs less than a booking, ordering, or lead-generation platform, and the final price also depends on the number of pages, custom features, and integrations. Share your requirements on WhatsApp or email and we send a fixed quote within 24 hours." },
  { q: "How long does it take to build a website or app?", a: "A business website typically takes two to four weeks, while custom apps and automation systems take longer depending on features. We agree on a timeline before work starts." },
  { q: "Do you work with businesses outside Bangalore?", a: "Yes. In Bengaluru we visit clients at their premises; clients elsewhere in India and abroad work with us over calls, WhatsApp updates and shared prototypes at every stage." },
  { q: "Can AI automation help a small business?", a: "Yes. AI workflows can handle repetitive work such as lead follow-ups, order handling, enquiry replies, and reporting, so a small team can serve more customers without extra hiring." },
  { q: "Will my website rank on Google?", a: "We build every site with fast load times, clean semantic code, mobile-first layouts, and SEO fundamentals such as metadata and structured data. Rankings also depend on content and competition, which we can help you plan." },
  { q: "What is your process?", a: "We work in five steps: Understand, Design, Build, Launch, and Scale. You get a clear plan, design previews, thorough QA, a smooth handover, and ongoing optimization." },
  { q: "How do I get started?", a: "Message us on WhatsApp at +91 7975495881 or email hello@decypherlab.in. We reply within 24 hours to discuss your project." },
];

/* ══════════════ SERVICES ══════════════ */
export const SERVICES = [
  {
    slug: "website-development",
    path: "/services/website-development",
    icon: "Monitor",
    name: "Website Development",
    cardDesc: "High-converting websites that load fast, rank on Google and AI search, and turn visitors into paying customers.",
    title: "Website Development Company in Bangalore | Decypher Lab",
    description: "Custom, fast, SEO-ready business websites built in 2–4 weeks by Decypher Lab, a Bangalore web development studio serving clients across India.",
    shot: { img: "scholarsedge", alt: "Scholar'sEdge Academy admissions website built by Decypher Lab" },
    h1Lead: "Website development that",
    h1Accent: "wins customers",
    answer: "Decypher Lab builds fast, mobile-first business websites for companies in Bangalore and across India. Every site is custom designed and coded for speed, ships with SEO fundamentals and structured data built in, and is shaped to turn visitors into enquiries. A focused business website typically takes two to four weeks.",
    includes: [
      { t: "Custom design", d: "No recycled templates. Layout, typography, and motion are designed around your brand and your customers." },
      { t: "Mobile-first build", d: "Most visitors arrive on a phone, so every page is designed for small screens first and scales up cleanly." },
      { t: "Technical SEO foundations", d: "Semantic HTML, unique titles and descriptions, sitemap, robots rules, and structured data so search engines understand your business." },
      { t: "Speed and Core Web Vitals", d: "Compressed images, lean JavaScript, and fast hosting so pages load quickly and hold their layout." },
      { t: "Lead capture", d: "Contact forms, WhatsApp click-to-chat, and analytics, so you can see which pages bring enquiries." },
      { t: "Launch and handover", d: "Deployment on your domain with SSL, a walkthrough of how everything works, and support after go-live." },
    ],
    idealFor: [
      "Local and service businesses that need a credible, searchable online presence",
      "Startups preparing a launch and needing a site that looks established from day one",
      "Manufacturers and exporters who need B2B credibility and an enquiry pipeline",
      "Businesses that need online bookings, ordering, or lead-generation features",
    ],
    approach: [
      { t: "Understand", d: "A short discovery call covers your goals, audience, competitors, and the pages you actually need." },
      { t: "Design preview", d: "You see the design and key pages before development begins, and we refine it with you." },
      { t: "Build and QA", d: "We build, then test across devices and browsers, checking speed, forms, and SEO basics." },
      { t: "Launch and grow", d: "We deploy, connect analytics, and can continue with content and optimization after launch." },
    ],
    faqs: [
      { q: "How long does a business website take?", a: "A focused business website typically takes two to four weeks from kickoff to launch. Sites with bookings, ordering, or custom dashboards take longer, and we agree on a timeline before work starts." },
      { q: "How much does a website cost?", a: "Price depends on the number of pages, custom features, and integrations. Share your requirements on WhatsApp or email and we send a fixed quote within 24 hours." },
      { q: "Will my website rank on Google?", a: "We build in the technical SEO foundations: fast loading, semantic markup, metadata, sitemap, and structured data. Rankings also depend on content and competition, and we can help you plan that." },
      { q: "Can you add online booking or ordering?", a: "Yes. We have built class-booking and café-ordering experiences, and we can scope booking, ordering, enquiry, and payment features to suit your business." },
      { q: "Do you work with clients outside Bangalore?", a: "Yes. We work remotely with clients across India and internationally, using calls, WhatsApp updates, and shared prototypes." },
    ],
    related: ["seo-aeo-geo", "custom-software"],
  },
  {
    slug: "custom-software",
    path: "/services/custom-software",
    icon: "Cpu",
    name: "Custom Software & SaaS",
    cardDesc: "Fully scalable, high-performing software: SaaS platforms, ERPs, dashboards and computer-vision systems built for real users.",
    title: "Custom Software & SaaS Development Bangalore | Decypher Lab",
    description: "Scalable custom software, multi-tenant SaaS, ERPs and computer-vision apps built in Bangalore. Live work: Kalpion, IFQM Moments and Vantage ERP.",
    shot: { img: "kalpion", alt: "Kalpion, a multi-tenant SaaS built by Decypher Lab" },
    h1Lead: "Custom software built",
    h1Accent: "to scale",
    answer: "Decypher Lab designs and builds scalable, high-performance custom software: multi-tenant SaaS platforms, ERPs, internal tools, and AI and computer-vision systems. Our live work includes Kalpion, an AI-scored employee ideation SaaS with a separate database per tenant; IFQM Moments, a face-recognition event photo finder on AWS Rekognition; and Vantage, the ERP that runs Scholar'sEdge Academy.",
    includes: [
      { t: "SaaS platforms", d: "Multi-tenant architecture, role-based access, billing (Razorpay), onboarding and admin consoles, with tenant data kept isolated." },
      { t: "ERP and internal tools", d: "Admissions, fees, inventory, attendance, payroll and accounts in one system that replaces spreadsheets and manual registers." },
      { t: "AI and computer vision", d: "LLM features with OpenAI and Gemini, face recognition and liveness with AWS Rekognition, and document and image pipelines." },
      { t: "Built to scale", d: "Background job queues, connection pooling, rate limits, caching and load testing, so the system holds up on its busiest day." },
      { t: "Security by default", d: "Hashed passwords, 2FA, CSRF protection, audit logs, least-privilege roles and privacy-first data handling (DPDP-aware)." },
      { t: "DevOps and handover", d: "Docker, CI/CD with GitHub Actions, automated tests, Vercel or VPS deployment, documentation and manuals for every role." },
    ],
    idealFor: [
      "Businesses running operations on spreadsheets, WhatsApp groups and paper registers",
      "Founders who need a production-ready SaaS MVP that can grow into a real product",
      "Organisations handling sensitive data that need proper roles, audit trails and privacy",
      "Teams that want AI or computer vision built into a real workflow, not a demo",
    ],
    approach: [
      { t: "Map the workflow", d: "We sit with the people who will use it and map every step, role and edge case before writing code." },
      { t: "Design the system", d: "Data model, architecture and screens are agreed up front, so the build is predictable." },
      { t: "Build in increments", d: "Working modules every week or two, with automated tests and a staging environment you can try." },
      { t: "Deploy and support", d: "Production deployment, monitoring, backups, user manuals and ongoing improvements." },
    ],
    faqs: [
      { q: "What kind of software have you built?", a: "Kalpion (multi-tenant employee ideation SaaS with AI scoring, 7 languages and Razorpay billing), IFQM Moments (face-recognition event photo finder on AWS Rekognition with liveness checks) and Vantage ERP (admissions, fees, attendance, payroll and accounts for Scholar'sEdge Academy)." },
      { q: "Can the software handle growth?", a: "Yes. We design for scale from day one with isolated tenant databases, background job queues, rate limiting, caching and load testing. IFQM Moments, for example, was load-tested with 1,000 simultaneous arrivals." },
      { q: "Which technologies do you use?", a: "Mostly React, Node.js and TypeScript with PostgreSQL or MySQL, deployed with Docker on a VPS or serverless on Vercel, plus AWS, OpenAI or Gemini where the product needs them." },
      { q: "How much does custom software cost?", a: "It depends on modules, roles and integrations. Share your workflow on WhatsApp or email and we send a scoped, fixed quote, usually starting with a focused first version." },
      { q: "Do I own the code?", a: "Yes. You get the source code, the deployment set-up and the documentation at handover." },
    ],
    related: ["ai-automation", "website-development"],
  },
  {
    slug: "mobile-app-development",
    path: "/services/mobile-app-development",
    icon: "Smartphone",
    name: "Mobile Applications",
    cardDesc: "Native-quality apps for Android that your customers will genuinely enjoy using.",
    title: "App Development Company in Bangalore | Decypher Lab",
    description: "Android and web apps for businesses: ordering, bookings, member and customer apps, and internal tools. Built by Decypher Lab, Bangalore.",
    shot: { img: "cafe", alt: "A cafe ordering app design by Decypher Lab" },
    h1Lead: "Android apps your customers",
    h1Accent: "keep using",
    answer: "Decypher Lab designs and builds Android mobile apps for businesses, including customer-facing apps for ordering and bookings and internal tools for teams. We handle design, development, testing, and Play Store publishing, and agree scope and timeline with you before work begins.",
    includes: [
      { t: "Product and UX design", d: "Clear user flows and interface design, prototyped so you can try the app before it is built." },
      { t: "Native-quality Android build", d: "Smooth, responsive apps built to feel at home on the phones your customers actually use." },
      { t: "Backend and admin", d: "The server, database, and admin panel behind the app, so you can manage orders, users, and content." },
      { t: "Integrations", d: "Payments, notifications, maps, WhatsApp, and other services, as your project requires." },
      { t: "Testing on real devices", d: "We test across screen sizes and Android versions to catch problems before your users do." },
      { t: "Play Store launch", d: "Help with store listing, release, and updates once the app is live." },
    ],
    idealFor: [
      "Businesses that want a direct channel to customers through ordering or loyalty features",
      "Service businesses that need appointment, booking, or tracking features",
      "Teams that need an internal app to replace spreadsheets and phone calls",
      "Startups validating a product idea with a first working version",
    ],
    approach: [
      { t: "Scope", d: "We define the must-have features for version one so the first release is focused and achievable." },
      { t: "Prototype", d: "Clickable designs let you review the flow and give feedback before development." },
      { t: "Build and test", d: "Iterative builds with regular demos, plus testing on real devices." },
      { t: "Publish and improve", d: "We help publish to the Play Store and plan updates based on real usage." },
    ],
    faqs: [
      { q: "Do you build iOS apps too?", a: "Our current focus is Android. If you also need iOS, message us with your requirements and we will discuss the options." },
      { q: "How long does an app take to build?", a: "Custom apps take longer than websites and depend on the features required. We agree on a timeline before work starts." },
      { q: "How much does an app cost?", a: "Cost depends on features, integrations, and whether you need an admin panel. Share your idea on WhatsApp or email and we send a fixed quote within 24 hours." },
      { q: "Should I build an app or a website?", a: "If customers need to find you on Google or you want the fastest launch, start with a website. If you need push notifications, repeat usage, or device features, an app makes sense. We will tell you honestly which fits." },
    ],
    related: ["website-development", "ai-automation"],
  },
  {
    slug: "ai-automation",
    path: "/services/ai-automation",
    icon: "Layers",
    name: "Automation & AI Systems",
    cardDesc: "Intelligent workflows and AI-powered tools that eliminate busywork and scale your operations.",
    title: "AI Automation for Small Business in India | Decypher Lab",
    description: "Automate lead follow-ups, enquiry replies, orders and reporting with AI workflows built by Decypher Lab, a Bangalore studio serving businesses across India.",
    shot: { img: "moments", alt: "IFQM Moments, an AI face-recognition app built by Decypher Lab" },
    h1Lead: "AI automation that",
    h1Accent: "removes busywork",
    answer: "Decypher Lab builds AI-powered workflows and automation systems that handle repetitive business tasks such as lead follow-ups, enquiry replies, order handling, and reporting. The goal is simple: a small team serves more customers without extra hiring or manual effort.",
    includes: [
      { t: "Workflow audit", d: "We map how work flows through your business today and identify the tasks worth automating first." },
      { t: "Lead capture and follow-up", d: "Enquiries from your site, WhatsApp, or email are logged and followed up automatically." },
      { t: "AI assistants for enquiries", d: "Assistants that answer common customer questions instantly and hand complex ones to your team." },
      { t: "Orders and bookings", d: "Automatic confirmations, reminders, and status updates that reduce manual back-and-forth." },
      { t: "Reporting and tool sync", d: "Data moves between your sheets, CRM, and website, with simple reports delivered on schedule." },
      { t: "Monitoring and handover", d: "We document what we build, test it with real cases, and stay available to adjust it as your business changes." },
    ],
    idealFor: [
      "Small teams drowning in repetitive messages, follow-ups, and data entry",
      "Businesses losing leads because replies are slow or inconsistent",
      "Operations that rely on spreadsheets copied between tools by hand",
      "Owners who want weekly reports without compiling them manually",
    ],
    approach: [
      { t: "Find the bottleneck", d: "We start with the task costing you the most time and design the smallest automation that fixes it." },
      { t: "Build and test", d: "We build the workflow and test it against real examples, including edge cases." },
      { t: "Go live with a safety net", d: "Automations launch with clear fallbacks so a person can step in whenever needed." },
      { t: "Refine", d: "We review results with you and extend automation to the next task." },
    ],
    faqs: [
      { q: "What can be automated?", a: "Typical examples are lead follow-ups, enquiry replies, order and booking confirmations, invoice and report generation, and data transfer between tools. If a task is repetitive and rule-based, it is usually a candidate." },
      { q: "Do I need a technical team to use it?", a: "No. We build and document the system so non-technical staff can run it, and we remain available for changes." },
      { q: "How is my business data handled?", a: "Before building, we explain which tools and third-party services will touch which data, and we use limited-access credentials. You decide what is connected." },
      { q: "Can AI automation help a small business?", a: "Yes. Small teams often benefit most because every hour saved on repetitive work goes straight back into serving customers." },
      { q: "How much does automation cost?", a: "It depends on the number of workflows and tools involved. Share what you want to automate and we send a fixed quote within 24 hours." },
    ],
    related: ["custom-software", "website-development"],
  },
  {
    slug: "seo-aeo-geo",
    path: "/services/seo-aeo-geo",
    takeaways: ["SEO gets a business ranked in Google's results; AEO gets its answer shown directly (snippets, People Also Ask, voice); GEO gets it named and cited inside AI answers from ChatGPT, Gemini, Perplexity, Claude and Google AI Overviews.", "All three start from the same base: a fast, crawlable website with clear answers, structured data and an accurate Google Business Profile.", "GEO adds one thing SEO alone does not: consistent mentions of the business on other trusted sites, because AI assistants recommend what many sources agree on."],
    table: {"title": "SEO vs AEO vs GEO: what each one does", "cols": ["", "SEO", "AEO", "GEO"], "rows": [["Goal", "Rank in search results", "Be the direct answer", "Be named and cited in AI answers"], ["Where you appear", "Google and Bing results", "Featured snippets, People Also Ask, voice answers", "ChatGPT, Gemini, Perplexity, Claude, Google AI Overviews"], ["What it needs", "Fast crawlable pages, relevant content, links, Google Business Profile", "Question-led headings, short direct answers near the top of the page", "AI crawler access, quotable facts with sources, consistent third-party mentions"], ["How it is measured", "Rankings and clicks in Search Console", "Snippet and People Also Ask ownership", "How often AI assistants mention or cite the business"]]},
    icon: "Search",
    name: "SEO, AEO & GEO",
    cardDesc: "Rank on Google and get recommended by ChatGPT, Gemini, Perplexity and AI Overviews, backed by digital marketing that converts.",
    title: "SEO, AEO & GEO Agency in Bangalore | Decypher Lab",
    description: "Rank on Google and get recommended by ChatGPT, Gemini and AI Overviews. Local SEO, AEO and GEO from a Bangalore studio that does it for live clients.",
    shot: { img: "devisiddhidatryai", alt: "DeviSiddhiDatryai, a site Decypher Lab ranks on Google and AI search" },
    h1Lead: "Rank on Google.",
    h1Accent: "Get recommended by AI.",
    answer: "Decypher Lab runs SEO, AEO (Answer Engine Optimization) and GEO (Generative Engine Optimization) together with digital marketing, so your business ranks on Google and gets cited by AI assistants such as ChatGPT, Gemini, Perplexity, Claude and Google AI Overviews. We are currently doing ranking and marketing for Scholar'sEdge Academy and DeviSiddhiDatryai.",
    includes: [
      { t: "Technical SEO audit and fixes", d: "Crawlability, indexing, Core Web Vitals, canonicals, sitemaps, redirects and site speed, fixed rather than just reported." },
      { t: "Schema and entity markup", d: "Organization, LocalBusiness, Service, Course, FAQ and Breadcrumb JSON-LD, so search and AI engines understand exactly who you are." },
      { t: "Answer-first content (AEO)", d: "Pages and blog posts written to answer real customer questions clearly, which is how snippets, People Also Ask boxes and voice answers are won." },
      { t: "AI search visibility (GEO)", d: "AI-crawler access, llms.txt, citation-ready passages, brand mentions and directory profiles that get AI tools recommending you." },
      { t: "Local SEO and Google Business Profile", d: "GBP optimisation, NAP consistency, reviews strategy and local landing pages for 'near me' searches." },
      { t: "Digital marketing", d: "Social media, Google and Meta ads, WhatsApp funnels, analytics and conversion tracking tied to real enquiries." },
    ],
    idealFor: [
      "Local businesses that want to show up for 'near me' and city searches",
      "Institutes, clinics and consultants competing for high-intent searches",
      "Businesses that want to appear when customers ask ChatGPT or Google AI for a recommendation",
      "Owners who want marketing measured in enquiries, not vanity metrics",
    ],
    approach: [
      { t: "Audit", d: "Technical, on-page, content and AI-visibility audit, plus a look at what competitors rank for." },
      { t: "Fix the foundations", d: "Speed, indexing, schema, robots.txt, sitemap and llms.txt, so every later effort compounds." },
      { t: "Publish and promote", d: "Keyword-led, answer-first pages and posts, Google Business Profile updates, and campaigns." },
      { t: "Measure and iterate", d: "Search Console, analytics and AI-answer checks every month, with a plain-language report." },
    ],
    faqs: [
      { q: "What is the difference between SEO, AEO and GEO?", a: "SEO improves where you rank in Google and Bing results. AEO makes your content the direct answer in snippets and voice search. GEO makes AI assistants such as ChatGPT, Gemini, Perplexity and Google AI Overviews mention and cite your business. They share foundations, so we run them together." },
      { q: "How long does SEO take to show results?", a: "Technical fixes can show up within weeks, while competitive rankings usually take three to six months of steady work. We report progress monthly so you can see what is moving." },
      { q: "Can you guarantee a number one ranking?", a: "No honest agency can guarantee rankings or AI answers. What we can do is fix everything that holds you back and keep building the signals search and AI engines reward, which is the work we are doing for Scholar'sEdge Academy and DeviSiddhiDatryai." },
      { q: "Which businesses are you currently ranking?", a: "We are currently running SEO, AEO, GEO and digital marketing for Scholar'sEdge Academy, a career training institute in Bangalore, and DeviSiddhiDatryai, an online Vedic astrologer in Bangalore." },
      { q: "Do you also run ads and social media?", a: "Yes. Digital marketing, including content, social media, Google and Meta ads, and WhatsApp funnels, is part of the service, so the traffic you earn turns into enquiries." },
    ],
    related: ["website-development", "website-redesign"],
  },
  {
    slug: "website-redesign",
    path: "/services/website-redesign",
    icon: "Zap",
    name: "Performance & Redesign",
    cardDesc: "Transform slow, outdated platforms into modern systems that drive measurable business growth.",
    title: "Website Redesign & Speed Optimization | Decypher Lab",
    description: "Replace a slow, outdated website with a fast modern one without losing search rankings. Redesign and performance optimization by Decypher Lab, Bangalore.",
    shot: { img: "jaideep", alt: "Jaideep Enterprises B2B website built by Decypher Lab" },
    h1Lead: "Redesign and speed-up for",
    h1Accent: "slow websites",
    answer: "Decypher Lab redesigns slow or outdated websites into fast, modern ones while preserving the search visibility they have already earned. We audit what you have, rebuild it for speed and clarity, and map every old URL to its new home so rankings are protected.",
    includes: [
      { t: "Performance and SEO audit", d: "We measure speed, mobile experience, and indexing health, and show you what is holding the site back." },
      { t: "Design refresh", d: "A modern, on-brand design with clearer navigation and stronger calls to action." },
      { t: "Rebuild for speed", d: "Lean code and optimized images replace heavy templates and bloated plugins." },
      { t: "SEO-safe migration", d: "Old URLs are redirected with 301 redirects, and titles, descriptions, and valuable content are carried over." },
      { t: "Mobile and accessibility fixes", d: "Readable text, usable buttons, and proper contrast for every visitor on every device." },
      { t: "Post-launch monitoring", d: "We watch search and speed data after launch and fix issues quickly." },
    ],
    idealFor: [
      "Sites that take too long to load, especially on mobile",
      "Websites that look dated and no longer reflect the business",
      "Platforms weighed down by plugins, templates, or old code",
      "Businesses whose enquiries are falling despite steady traffic",
    ],
    approach: [
      { t: "Audit", d: "A written review of speed, structure, content, and search performance." },
      { t: "Plan the migration", d: "We list every important URL and decide what stays, merges, or redirects." },
      { t: "Rebuild", d: "New design and code, built alongside your current site so nothing goes offline." },
      { t: "Switch and verify", d: "We launch, submit the new sitemap, and verify redirects and indexing." },
    ],
    faqs: [
      { q: "Will I lose my Google rankings if I redesign?", a: "Done carefully, a redesign should protect them. We keep valuable content, preserve metadata, and 301-redirect old URLs. Short-term fluctuation can happen after any migration, so we monitor closely." },
      { q: "How long does a redesign take?", a: "Most business site redesigns take two to four weeks, depending on size and features." },
      { q: "Can you only improve the speed without a full redesign?", a: "Often, yes. If the design still works, we can focus on image optimization, code cleanup, and caching. The audit tells us which path is right." },
      { q: "Do you work with my current platform?", a: "We can work with your existing content and, where it helps, move it to a faster setup. We explain the trade-offs first." },
    ],
    related: ["website-development", "ai-automation"],
  },
];

export const ALL_PAGES = [...SERVICES, ...EXTRA_PAGES];
export const serviceBySlug = (slug) => ALL_PAGES.find((s) => s.slug === slug);
export { EXTRA_PAGES, INDUSTRIES, SOLUTIONS, CASE_STUDIES, GUIDES, KIND_CRUMB, LOCAL_PAGES, BLOGS };

/* ══════════════ ABOUT PAGE ══════════════ */
export const ABOUT = {
  path: "/about",
  title: "About Decypher Lab | Bangalore Web, App & AI Studio",
  description: "Decypher Lab is a Bangalore-based digital studio building websites, Android apps and AI automation for businesses across India. Meet the studio and how we work.",
  answer: "Decypher Lab is a digital studio based in Bangalore, India, started in 2025. We build high-converting websites, fully scalable custom software and AI automation, and we run SEO, AEO, GEO and digital marketing for growing businesses across India and internationally.",
  blocks: [
    { t: "Not to be confused with", d: "Decypher Lab (spelled with a \"y\", website decypherlab.in) is a web and software studio in Bengaluru, founded in 2025 by Yashas R. It is a separate business with no connection to Decipher Labs Limited, the Hyderabad pharmaceutical and IT company listed on the BSE." },
    { t: "Who runs it", d: "Decypher Lab was founded in 2025 by Yashas R, who leads design and engineering on every project, from business websites to multi-tenant SaaS, ERP and computer-vision systems such as Kalpion, Vantage ERP and IFQM Moments, and who runs the SEO, AEO and GEO work for clients like Scholar'sEdge Academy and DeviSiddhiDatryai." },
    { t: "What we do", d: "We design and build conversion-focused websites, scalable custom software (SaaS, ERPs, computer vision), Android apps and AI automation, and we run SEO, AEO, GEO and digital marketing so businesses rank on Google and get recommended by AI. Everything we ship is built for speed, clarity and measurable business results." },
    { t: "How we work", d: "In Bengaluru we come to you: we visit your shop, clinic, institute or office to understand the business, show design previews and hand over in person. Clients elsewhere in India get the same process remotely: discovery calls, design previews before development, WhatsApp updates during the build, and a clear handover at launch. You get a fixed quote within 24 hours of sharing your requirements." },
    { t: "What we care about", d: "Fast load times, clean semantic code, mobile-first layouts, and honest advice. If a simpler solution fits your business better than the one you asked for, we say so." },
    { t: "Who we work with", d: "Training institutes, healthcare and wellness practices, astrologers and consultants, artists and handmade brands, manufacturers and exporters, and organisations that need custom software. Recent work includes Scholar'sEdge Academy, DeviSiddhiDatryai, Kala Kriti, Well Fed by Soundarya, Kalpion, IFQM Moments and Vantage ERP." },
  ],
};

/* ══════════════ CONTACT PAGE ══════════════ */
export const CONTACT = {
  path: "/contact",
  title: "Contact Decypher Lab | Web & Software Studio, Bengaluru",
  description: "Contact Decypher Lab in Bengaluru: WhatsApp or call +91 7975495881, or email hello@decypherlab.in. Fixed quote within 24 hours, free design preview.",
  answer: "Message us on WhatsApp or call +91 7975495881, or email hello@decypherlab.in. Tell us what you want to build and we reply with a fixed quote within 24 hours, usually with a free design preview. We are based in JP Nagar, Bengaluru, meet in person across South Bengaluru, and work remotely with clients across India.",
};

/* ══════════════ PRIVACY POLICY ══════════════ */
export const PRIVACY = {
  path: "/privacy",
  title: "Privacy Policy | Decypher Lab, Bengaluru Web Studio",
  description: "How Decypher Lab handles information from visitors and enquiries: what we collect through the contact form, WhatsApp and Google Analytics, why, and your choices.",
  updated: "3 December 2026",
  answer: "Decypher Lab collects only what you choose to send us (through the contact form, WhatsApp, email or phone) and anonymous usage statistics from Google Analytics. We use it to reply to you and to improve this website. We do not sell your information. Email hello@decypherlab.in to see, correct or delete anything we hold about you.",
  blocks: [
    { t: "Who we are", d: "Decypher Lab is a web and software studio in Bengaluru, India, founded by Yashas R. For any privacy question or request, email hello@decypherlab.in or call/WhatsApp +91 7975495881." },
    { t: "What you send us", d: "If you use the contact form, we receive your name, your email address or phone number, and your message. The form is delivered to our inbox by Web3Forms. If you message us on WhatsApp, email or call us, we receive what you share there. We use this only to reply to you and to discuss your project." },
    { t: "Analytics", d: "We use Google Analytics 4 to understand how visitors use the site: pages viewed, approximate location (city level), device and browser, and clicks on our WhatsApp, phone, email and brochure links. Google Analytics uses cookies. This data helps us improve the site; we do not use it to identify you personally." },
    { t: "Services that load on this site", d: "The site is hosted on Vercel, which keeps standard server logs (such as IP address and request time) for security and reliability. Fonts are loaded from Google Fonts. Each of these providers processes data under its own privacy policy." },
    { t: "On your device", d: "We store one setting in your browser, your light or dark theme choice, so the site remembers it. It never leaves your device." },
    { t: "Sharing and selling", d: "We do not sell or rent your information. We share it only with the service providers named above, to run the site, or when the law requires it." },
    { t: "How long we keep it", d: "Enquiries are kept for as long as needed to respond and to manage any project that follows, and for records the law requires. You can ask us to delete your enquiry at any time." },
    { t: "Your choices and rights", d: "You can ask to see, correct or delete the personal data we hold about you, and withdraw consent, by emailing hello@decypherlab.in. We respond within 30 days. You can block or delete cookies in your browser settings, or use Google's opt-out add-on for Analytics. We aim to follow India's Digital Personal Data Protection Act, 2023." },
    { t: "Changes", d: "If this policy changes, we will update this page and the date at the top." },
  ],
};

/* ══════════════ ROUTES + HEAD METADATA ══════════════ */
// Bengaluru localities where we visit clients (a service-area business), plus India for remote projects.
const AREA_SERVED = [
  { "@type": "City", name: "Bengaluru", alternateName: "Bangalore" },
  ...["JP Nagar", "Jayanagar", "BTM Layout", "Banashankari", "Basavanagudi", "HSR Layout", "Koramangala", "Bannerghatta Road",
    "Electronic City", "Indiranagar", "Whitefield", "Rajarajeshwari Nagar", "Marathahalli", "Sarjapur Road"].map((n) => ({
    "@type": "Place", name: `${n}, Bengaluru`,
  })),
  { "@type": "Country", name: "India" },
];
const orgSchema = () => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: "Decypher Lab",
  url: `${SITE}/`,
  logo: { "@type": "ImageObject", "@id": `${SITE}/#logo`, url: `${SITE}/logo-icon.png`, contentUrl: `${SITE}/logo-icon.png`, width: 720, height: 720, caption: "Decypher Lab" },
  image: `${SITE}/og-image.jpg`,
  description: "Bangalore-based digital studio building high-converting websites, scalable custom software (SaaS, ERP, computer vision), AI automation, and SEO, AEO and GEO services that help businesses rank on Google and AI search.",
  foundingDate: "2025",
  founder: { "@type": "Person", "@id": PERSON_ID, name: FOUNDER.name, jobTitle: "Founder", worksFor: { "@id": ORG_ID }, url: `${SITE}/about` },
  email: EMAIL,
  telephone: "+917975495881",
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
  areaServed: AREA_SERVED,
  contactPoint: { "@type": "ContactPoint", contactType: "sales", email: EMAIL, telephone: "+917975495881", url: WA_URL },
  knowsAbout: ["Website development", "Conversion rate optimization", "Custom software development", "SaaS development", "ERP development", "Computer vision", "Face recognition", "AI automation", "Search engine optimization", "Answer engine optimization", "Generative engine optimization", "AI search visibility", "Local SEO", "Digital marketing", "Android app development", "Website redesign", "Web app development", "MVP development", "Institute management software", "School ERP", "Restaurant website design", "Gym website design", "Salon website design", "Clinic website design", "Coaching centre website design", "Online booking systems", "Google Business Profile optimization", "Structured data", "llms.txt"],
  sameAs: [INSTA],
  alternateName: ["Decypher Lab Bengaluru", "decypherlab.in"],
  disambiguatingDescription: "Decypher Lab (spelled with a \"y\", website decypherlab.in) is a web and software studio in Bengaluru, founded in 2025 by Yashas R. It is a separate business with no connection to Decipher Labs Limited, the Hyderabad pharmaceutical and IT company listed on the BSE.",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: [...SERVICES, ...SOLUTIONS].map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, description: s.cardDesc, url: `${SITE}${s.path}` },
    })),
  },
});

const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE}/`,
  name: "Decypher Lab",
  publisher: { "@id": ORG_ID },
  inLanguage: "en-IN",
});

const faqSchema = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

const breadcrumb = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${SITE}${it.path}` })),
});

const portfolioSchema = () => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Decypher Lab portfolio",
  itemListElement: [...WEB_PROJECTS.slice(0, 5), ...SOFTWARE_PROJECTS].map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "CreativeWork",
      name: p.title,
      description: p.desc,
      genre: p.cat,
      ...(p.link ? { url: p.link } : {}),
      creator: { "@id": ORG_ID },
    },
  })),
});

export const WORK = {
  path: "/work",
  title: "Portfolio: Websites, SaaS, ERP & AI Projects | Decypher Lab",
  description: "Live work by Decypher Lab: Scholar'sEdge Academy, DeviSiddhiDatryai, Kala Kriti, Well Fed by Soundarya, Kalpion SaaS, IFQM Moments and Vantage ERP.",
  answer: "Every project here is live and was designed and built by Decypher Lab. They range from high-converting business websites to a multi-tenant SaaS platform, a face-recognition app on AWS and a full ERP. Two of them, Scholar'sEdge Academy and DeviSiddhiDatryai, are also clients we currently rank and market on Google and AI search.",
};

/* Hub pages: one per group, so breadcrumbs and internal links point to real, indexable pages. */
export const HUBS = [
  {
    path: "/services", name: "Services",
    title: "Web, App, Software & SEO Services in Bangalore | Decypher Lab",
    description: "Every service Decypher Lab offers: website development, app and software development, institute ERP, SaaS MVPs, AI, and SEO, AEO and GEO in Bangalore.",
    eyebrow: "// Services", lead: "Everything you need to", accent: "grow online",
    answer: "Decypher Lab is a Bangalore web and software studio. We build websites, Android and web apps, custom software, ERPs and SaaS products, AI and computer-vision systems, and we run SEO, AEO and GEO so businesses rank on Google and get recommended by AI assistants. Pick a service below to see what is included, who it is for and how we work.",
    items: () => [...SERVICES, ...SOLUTIONS],
  },
  {
    path: "/industries", name: "Industries",
    title: "Websites for Cafes, Gyms, Salons & Clinics | Decypher Lab",
    description: "Website design for Bangalore businesses by industry: cafes and restaurants, gyms, salons, dietitians, coaching centres and clinics, with booking and local SEO.",
    eyebrow: "// Industries", lead: "Websites built for", accent: "your kind of business",
    answer: "Every kind of business wins customers differently. A cafe needs bookings and direct orders, a gym needs trial sign-ups, a coaching centre needs admissions, and a clinic needs appointments. Decypher Lab builds websites and software for each of these in Bangalore, with local SEO so nearby customers find you first.",
    items: () => INDUSTRIES,
  },
  {
    path: "/case-studies", name: "Case studies",
    title: "Case Studies: SaaS, ERP, AI & Website Projects | Decypher Lab",
    description: "How Decypher Lab built Kalpion (multi-tenant SaaS), Vantage ERP, IFQM Moments (face recognition on AWS) and Scholar'sEdge Academy's website, SEO and ERP.",
    eyebrow: "// Case studies", lead: "Real projects,", accent: "built and running",
    answer: "These are live systems Decypher Lab designed and built: a multi-tenant SaaS with AI scoring, a custom ERP that runs a training institute, a face-recognition photo finder on AWS, and an institute website we also rank and market. Each case study covers the problem, what we built, the technology and how we built it.",
    items: () => CASE_STUDIES,
  },
  {
    path: "/guides", name: "Guides",
    title: "Guides: Website Cost, App Cost & AI Search | Decypher Lab",
    description: "Plain answers to common questions: how much a website costs in Bangalore, what drives app development cost in India, and how to get recommended by ChatGPT.",
    eyebrow: "// Guides", lead: "Straight answers", accent: "before you spend",
    answer: "Short, practical guides from Decypher Lab on what websites and apps cost and why, and how businesses get found on Google and recommended by AI assistants like ChatGPT, Gemini and Perplexity.",
    items: () => GUIDES,
  },
  {
    path: "/blog", name: "Blog",
    title: "Blog: Local SEO, Admissions & App Guides | Decypher Lab",
    description: "In-depth articles from Decypher Lab on Google Business Profile, getting more admissions for coaching institutes, gym apps, websites and AI search, for Indian businesses.",
    eyebrow: "// Blog", lead: "Practical guides for", accent: "growing your business",
    answer: "Long-form, practical articles from Decypher Lab for business owners in India: how to rank on Google Maps, how coaching institutes can get more admissions, what a gym app should do, and more. Every article is written from our own client work and checked against primary sources such as Google's guidelines and government notifications.",
    items: () => BLOGS,
  },
];
export const hubByPath = (p) => HUBS.find((h) => h.path === p);

export const ROUTES = [
  {
    path: "/",
    title: "Decypher Lab | Web, Software, AI & SEO Agency in Bangalore",
    description: "Bangalore studio building high-converting websites, SaaS, ERP and AI software, and running SEO, AEO and GEO that rank you on Google and in AI answers.",
    schema: () => [orgSchema(), websiteSchema(), portfolioSchema(), faqSchema(FAQS)],
  },
  {
    path: WORK.path,
    title: WORK.title,
    description: WORK.description,
    schema: () => [
      { "@context": "https://schema.org", "@type": "CollectionPage", url: `${SITE}${WORK.path}`, name: WORK.title, description: WORK.description, about: { "@id": ORG_ID } },
      portfolioSchema(),
      breadcrumb([{ name: "Home", path: "/" }, { name: "Work", path: WORK.path }]),
    ],
  },
  ...SERVICES.map((s) => ({
    path: s.path,
    title: s.title,
    description: s.description,
    ogImage: s.shot ? `${SITE}/og/${s.shot.img}.jpg` : undefined,
    schema: () => [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: s.name,
        serviceType: s.name,
        description: s.description,
        url: `${SITE}${s.path}`,
        provider: { "@id": ORG_ID },
        areaServed: AREA_SERVED,
        ...(s.shot ? { image: `${SITE}/screens/${s.shot.img}.webp` } : {}),
      },
      breadcrumb([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: s.name, path: s.path }]),
      faqSchema(s.faqs),
    ],
  })),
  ...EXTRA_PAGES.map((p) => {
    const crumb = KIND_CRUMB[p.kind];
    const main =
      p.kind === "case" || p.kind === "guide" || p.kind === "blog"
        ? {
            "@context": "https://schema.org",
            "@type": p.kind === "blog" ? "BlogPosting" : "Article",
            headline: p.title.split(" | ")[0],
            description: p.description,
            url: `${SITE}${p.path}`,
            mainEntityOfPage: `${SITE}${p.path}`,
            author: { "@type": "Person", "@id": PERSON_ID, name: FOUNDER.name, jobTitle: "Founder", url: `${SITE}/about`, worksFor: { "@id": ORG_ID } },
            publisher: { "@id": ORG_ID },
            datePublished: p.datePublished || "2026-12-02",
            ...(p.sections ? { articleSection: p.sections.map((x) => x.h), wordCount: [p.answer, ...p.sections.flatMap((x) => [...x.p, ...(x.list || [])])].join(" ").split(/\s+/).length } : {}),
            dateModified: LASTMOD,
            image: p.shot ? `${SITE}/screens/${p.shot.img}.webp` : `${SITE}/og-image.jpg`,
            inLanguage: "en-IN",
            about: p.software
              ? {
                  "@type": p.software.type || "WebApplication",
                  name: p.software.name,
                  description: p.software.description,
                  applicationCategory: p.software.category,
                  operatingSystem: "Web",
                  ...(p.software.url ? { url: p.software.url } : {}),
                  creator: { "@id": ORG_ID },
                }
              : p.name,

          }
        : {
            "@context": "https://schema.org",
            "@type": "Service",
            name: p.name,
            serviceType: p.name,
            description: p.description,
            url: `${SITE}${p.path}`,
            provider: { "@id": ORG_ID },
            areaServed: AREA_SERVED,
            ...(p.shot ? { image: `${SITE}/screens/${p.shot.img}.webp` } : {}),
          };
    return {
      path: p.path,
      title: p.title,
      description: p.description,
      ogImage: p.shot ? `${SITE}/og/${p.shot.img}.jpg` : undefined,
      schema: () => [
        main,
        breadcrumb([{ name: "Home", path: "/" }, { name: crumb.label, path: crumb.path }, { name: p.name, path: p.path }]),
        faqSchema(p.faqs),
      ],
    };
  }),
  ...HUBS.map((h) => ({
    path: h.path,
    title: h.title,
    description: h.description,
    schema: () => [
      { "@context": "https://schema.org", "@type": "CollectionPage", url: `${SITE}${h.path}`, name: h.title, description: h.description, about: { "@id": ORG_ID }, isPartOf: { "@id": WEBSITE_ID } },
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: h.name,
        itemListElement: h.items().map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}${p.path}`, name: p.name })),
      },
      breadcrumb([{ name: "Home", path: "/" }, { name: h.name, path: h.path }]),
    ],
  })),
  {
    path: CONTACT.path,
    title: CONTACT.title,
    description: CONTACT.description,
    schema: () => [
      { "@context": "https://schema.org", "@type": "ContactPage", url: `${SITE}${CONTACT.path}`, name: CONTACT.title, description: CONTACT.description, about: { "@id": ORG_ID } },
      breadcrumb([{ name: "Home", path: "/" }, { name: "Contact", path: CONTACT.path }]),
    ],
  },
  {
    path: PRIVACY.path,
    title: PRIVACY.title,
    description: PRIVACY.description,
    schema: () => [
      { "@context": "https://schema.org", "@type": "WebPage", url: `${SITE}${PRIVACY.path}`, name: PRIVACY.title, description: PRIVACY.description, about: { "@id": ORG_ID }, dateModified: "2026-12-03" },
      breadcrumb([{ name: "Home", path: "/" }, { name: "Privacy Policy", path: PRIVACY.path }]),
    ],
  },
  {
    path: ABOUT.path,
    title: ABOUT.title,
    description: ABOUT.description,
    schema: () => [
      { "@context": "https://schema.org", "@type": "AboutPage", url: `${SITE}${ABOUT.path}`, name: ABOUT.title, about: { "@id": ORG_ID } },
      breadcrumb([{ name: "Home", path: "/" }, { name: "About", path: ABOUT.path }]),
    ],
  },
];

export const NOT_FOUND = {
  path: "/404",
  title: "Page not found | Decypher Lab",
  description: "This page could not be found.",
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function buildHead(route, { noindex = false } = {}) {
  const url = route.path === "/" ? `${SITE}/` : `${SITE}${route.path}`;
  const img = route.ogImage || `${SITE}/og-image.jpg`;
  const robots = noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1";
  const lines = [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    KEYWORDS[route.path] ? `<meta name="keywords" content="${esc(KEYWORDS[route.path].kw.join(", "))}" />` : "",
    noindex ? "" : `<link rel="canonical" href="${url}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<meta name="theme-color" content="#ffffff" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Decypher Lab" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${img}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(route.title)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(route.title)}" />`,
    `<meta name="twitter:description" content="${esc(route.description)}" />`,
    `<meta name="twitter:image" content="${img}" />`,
    ...(route.schema ? route.schema().map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`) : []),
  ];
  return lines.filter(Boolean).join("\n    ");
}
