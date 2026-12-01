// Post-build step: renders every route to static HTML so crawlers (including AI crawlers that don't run JS)
// get real content, and writes sitemap.xml. Runs after `vite build` (client) and `vite build --ssr` (server bundle).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { ROUTES, NOT_FOUND, SITE, LASTMOD, buildHead } from "../src/site/data.js";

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

for (const route of ROUTES) {
  const out = route.path === "/" ? join(dist, "index.html") : join(dist, route.path, "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page(route));
  console.log("prerendered", route.path);
}

writeFileSync(join(dist, "404.html"), page(NOT_FOUND, { noindex: true }));
console.log("prerendered 404.html");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((r) => `  <url>
    <loc>${SITE}${r.path === "/" ? "/" : r.path}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <priority>${r.path === "/" ? "1.0" : r.path.startsWith("/services") || r.path === "/work" ? "0.8" : "0.6"}</priority>
  </url>`).join("\n")}
</urlset>
`;
writeFileSync(join(dist, "sitemap.xml"), sitemap);
writeFileSync(resolve("public/sitemap.xml"), sitemap); // keep the committed copy in sync
console.log("sitemap.xml written");
