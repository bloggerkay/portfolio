// Runs after `vite build`. Static hosts can't give a single-page app per-route <head> tags, so this
// writes a copy of index.html for each route with its own title, description, canonical URL and
// social-preview tags, plus sitemap.xml and robots.txt. The React app still takes over on load.
import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { pathToFileURL } from "node:url";

const SITE = (process.env.VITE_SITE_URL || "https://eric-lartey-portfolio.vercel.app").replace(/\/$/, "");
const dist = "dist";
const tmp = "node_modules/.cache/projects.mjs";
await build({ entryPoints: ["src/data/projects.ts"], bundle: true, format: "esm", outfile: tmp, logLevel: "silent" });
const { projects } = await import(pathToFileURL(`${process.cwd()}/${tmp}`).href);

const base = readFileSync(`${dist}/index.html`, "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const OG = `${SITE}/og-image.png`;

function page({ path, title, description, body }) {
  const url = `${SITE}${path}`;
  let html = base
    .replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${OG}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${OG}$2`);
  if (body) html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, `<noscript><main style="font-family:system-ui,sans-serif;max-width:40rem;margin:4rem auto;padding:0 1.25rem;line-height:1.6">${body}</main></noscript>`);
  return html;
}
const write = (path, html) => { const dir = `${dist}${path}`; mkdirSync(dir, { recursive: true }); writeFileSync(`${dir}/index.html`, html); };

// Home keeps its canonical/OG values but is rewritten with the configured SITE URL.
writeFileSync(`${dist}/index.html`, page({ path: "/", title: "Eric Owiredu Akumia Lartey — Full-Stack Developer", description: "Full-stack developer in Kumasi, Ghana building web and mobile products with React, TypeScript and Node.js, with a background in UI/UX and brand design." }));

for (const p of projects) {
  write(`/projects/${p.slug}`, page({
    path: `/projects/${p.slug}`,
    title: `${p.title} — case study | Eric Lartey`,
    description: p.summary,
    body: `<h1>${esc(p.title)}</h1><p>${esc(p.summary)}</p><p><a href="/">Back to the portfolio</a></p>`,
  }));
}
write("/resume", page({ path: "/resume", title: "Résumé — Eric Owiredu Akumia Lartey", description: "Printable résumé for Eric Owiredu Akumia Lartey, Full-Stack Developer." }));

const urls = ["/", ...projects.map((p) => `/projects/${p.slug}`), "/resume"];
const today = new Date().toISOString().slice(0, 10);
writeFileSync(`${dist}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`);
writeFileSync(`${dist}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`postbuild: ${urls.length} routes, sitemap.xml and robots.txt written for ${SITE}`);
