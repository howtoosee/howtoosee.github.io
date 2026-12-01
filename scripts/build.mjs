import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { siteData } from "../src/data/site.mjs";
import { renderLayout } from "../src/templates/layout.mjs";
import { renderHomePage } from "../src/templates/pages/home.mjs";
import { renderPublicationsPage } from "../src/templates/pages/publications.mjs";
import { renderCvPage } from "../src/templates/pages/cv.mjs";
import { renderTeachingPage } from "../src/templates/pages/teaching.mjs";
import { renderInterestsPage } from "../src/templates/pages/interests.mjs";
import { renderNotFoundPage } from "../src/templates/pages/not-found.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT_DIR = path.resolve(__dirname, "..");
export const OUT_DIR = path.join(ROOT_DIR, "_site");

const ROUTES = [
  { outPath: "index.html", render: renderHomePage },
  { outPath: "publications-projects/index.html", render: renderPublicationsPage },
  { outPath: "cv/index.html", render: renderCvPage },
  { outPath: "teaching/index.html", render: renderTeachingPage },
  { outPath: "interests-and-hobbies/index.html", render: renderInterestsPage },
  { outPath: "404.html", render: renderNotFoundPage }
];

export function buildSite() {
  const start = Date.now();
  rmSync(OUT_DIR, { recursive: true, force: true });
  mkdirSync(OUT_DIR, { recursive: true });

  // Render all HTML pages
  for (const route of ROUTES) {
    const page = route.render();
    const html = renderLayout(page);
    const target = path.join(OUT_DIR, route.outPath);
    mkdirSync(path.dirname(target), { recursive: true });
    writeFileSync(target, html, "utf8");
  }

  // Copy styles & scripts
  mkdirSync(path.join(OUT_DIR, "assets/css"), { recursive: true });
  mkdirSync(path.join(OUT_DIR, "assets/js"), { recursive: true });
  cpSync(path.join(ROOT_DIR, "src/styles/main.css"), path.join(OUT_DIR, "assets/css/main.css"));
  cpSync(path.join(ROOT_DIR, "src/scripts/app.js"), path.join(OUT_DIR, "assets/js/app.js"));

  // Copy images & favicons
  cpSync(path.join(ROOT_DIR, "assets/img"), path.join(OUT_DIR, "assets/img"), { recursive: true });

  // Generate robots.txt, sitemap.xml, and .nojekyll
  writeFileSync(
    path.join(OUT_DIR, "robots.txt"),
    `User-agent: *\nAllow: /\nSitemap: ${siteData.url}/sitemap.xml\n`,
    "utf8"
  );

  const sitemapUrls = siteData.nav
    .map(
      (item) => `  <url>\n    <loc>${siteData.url}${item.href}</loc>\n  </url>`
    )
    .join("\n");

  writeFileSync(
    path.join(OUT_DIR, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`,
    "utf8"
  );

  writeFileSync(path.join(OUT_DIR, ".nojekyll"), "", "utf8");

  const elapsed = Date.now() - start;
  console.log(`Built ${ROUTES.length} pages into _site/ in ${elapsed}ms`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  buildSite();
}
