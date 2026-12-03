// Post-build step: renders every route to static HTML so crawlers (including AI crawlers that don't run JS)
// get real content, and writes sitemap.xml. Runs after `vite build` (client) and `vite build --ssr` (server bundle).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { ROUTES, NOT_FOUND, SITE, LASTMOD, buildHead, ALL_PAGES, HUBS, ABOUT, FAQS } from "../src/site/data.js";

const dist = resolve("dist");
const template = readFileSync(join(dist, "index.html"), "utf-8");
const { render } = await import(pathToFileURL(resolve("dist-ssr/entry-server.js")).href);

const SEO_BLOCK = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;

function page(route, opts) {
  const html = template
    .replace(SEO_BLOCK, buildHead(route, opts))
    .replace('<div id="root"></div>', `<div id="root">${render(route.path)}</div>`);
  if (!html.includes('<div id="root">') || html.includes('<div id="root"></div>')) throw new Error(`prerender failed for ${route.path}`);
  return html;
}

// Per-page lastmod: a page's date only moves when its own rendered content or head metadata changes.
// scripts/lastmod.json is committed, so dates survive rebuilds (bundle hashes are excluded on purpose).
const LASTMOD_FILE = resolve("scripts/lastmod.json");
const prevMod = existsSync(LASTMOD_FILE) ? JSON.parse(readFileSync(LASTMOD_FILE, "utf-8")) : {};
const today = new Date().toISOString().slice(0, 10);
const nextMod = {};

for (const route of ROUTES) {
  const out = route.path === "/" ? join(dist, "index.html") : join(dist, route.path, "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page(route));
  const hash = createHash("sha256").update(render(route.path) + buildHead(route)).digest("hex").slice(0, 16);
  const prev = prevMod[route.path];
  nextMod[route.path] = prev && prev.hash === hash ? prev : { hash, date: today };
  console.log("prerendered", route.path, nextMod[route.path].date);
}
writeFileSync(LASTMOD_FILE, JSON.stringify(nextMod, null, 2) + "\n");

writeFileSync(join(dist, "404.html"), page(NOT_FOUND, { noindex: true }));
console.log("prerendered 404.html");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${ROUTES.map((r) => `  <url>
    <loc>${SITE}${r.path === "/" ? "/" : r.path}</loc>
    <lastmod>${(nextMod[r.path] || {}).date || LASTMOD}</lastmod>${r.ogImage ? `
    <image:image><image:loc>${r.ogImage.replace("/og/", "/screens/").replace(".jpg", ".webp")}</image:loc></image:image>` : ""}
  </url>`).join("\n")}
</urlset>
`;
writeFileSync(join(dist, "sitemap.xml"), sitemap);
writeFileSync(resolve("public/sitemap.xml"), sitemap); // keep the committed copy in sync
console.log("sitemap.xml written");

// llms-full.txt: the full text of every page in plain Markdown, so AI assistants can read and cite the whole site in one fetch.
const md = [
  "# Decypher Lab (full site content)",
  "",
  `> ${ABOUT.answer}`,
  "",
  `Website: ${SITE}/ · Email: hello@decypherlab.in · Phone/WhatsApp: +91 7975495881 · Bengaluru, India (service-area business: we visit clients across Bengaluru)`,
  "",
  "## Frequently asked questions",
  ...FAQS.map((f) => `- **${f.q}** ${f.a}`),
  "",
  ...HUBS.flatMap((h) => [
    `## ${h.name}`, "", h.answer, "",
    ...h.items().flatMap((p) => {
      const full = ALL_PAGES.find((x) => x.slug === p.slug);
      return [
        `### ${full.name}`,
        `URL: ${SITE}${full.path}`,
        "",
        full.answer,
        "",
        ...(full.sections || []).flatMap((s) => [`#### ${s.h}`, ...s.p, ...(s.list || []).map((x) => `- ${x}`), ""]),
        ...(full.includes || []).map((i) => `- ${i.t}: ${i.d}`),
        "",
        ...(full.idealFor || []).map((i) => `- ${i}`),
        "",
        ...(full.takeaways ? ["Key takeaways:", ...full.takeaways.map((x) => `- ${x}`), ""] : []),
        ...(full.table ? [
          `${full.table.title}:`, "",
          `| ${full.table.cols.join(" | ")} |`, `|${full.table.cols.map(() => " --- ").join("|")}|`,
          ...full.table.rows.map((r) => `| ${r.join(" | ")} |`), "",
        ] : []),
        ...(full.stats || []).map((s) => `- ${s.v}: ${s.d} (Source: ${s.src}, ${s.url})`),
        ...full.faqs.map((f) => `- **${f.q}** ${f.a}`),
        "",
      ];
    }),
  ]),
].join("\n");
writeFileSync(join(dist, "llms-full.txt"), md);
writeFileSync(resolve("public/llms-full.txt"), md);
console.log("llms-full.txt written");
