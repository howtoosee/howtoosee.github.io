import { siteData } from "../data/site.mjs";
import { escapeHtml, icons } from "./components.mjs";

export function renderLayout({
  title,
  description = siteData.description,
  canonicalPath = "/",
  activePath = "/",
  structuredData = null,
  bodyHtml
}) {
  const fullTitle =
    activePath === "/" ? `${siteData.name} (${siteData.chineseName})` : `${title} · ${siteData.name}`;
  const canonicalUrl = `${siteData.url}${canonicalPath}`;
  const ogImage = `${siteData.url}${siteData.avatar}`;
  const jsonLdHtml = structuredData
    ? `<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, "\\u003c")}</script>`
    : "";

  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="author" content="${escapeHtml(siteData.name)}">
  <meta name="theme-color" content="#0b0c0e">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">

  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtml(fullTitle)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:image" content="${escapeHtml(ogImage)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(fullTitle)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${escapeHtml(ogImage)}">

  <link rel="icon" type="image/svg+xml" href="/assets/img/favicons/favicon.svg">
  <link rel="icon" type="image/png" sizes="96x96" href="/assets/img/favicons/favicon-96x96.png">
  <link rel="shortcut icon" href="/assets/img/favicons/favicon.ico">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/img/favicons/apple-touch-icon.png">
  <link rel="manifest" href="/assets/img/favicons/site.webmanifest">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">

  <script>
    (function () {
      try {
        var saved = localStorage.getItem("xc-theme");
        if (saved === "light" || saved === "dark") {
          document.documentElement.setAttribute("data-theme", saved);
        }
      } catch (e) {}
    })();
  </script>

  <link rel="stylesheet" href="/assets/css/main.css">
  ${jsonLdHtml}
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>

  <div class="site-shell">
    <header class="site-header">
      <div class="container">
        <nav class="nav-bar" aria-label="Primary">
          <a class="site-brand" href="/">${escapeHtml(siteData.name)}</a>

          <div class="nav-right">
            <div class="nav-links">
              ${siteData.nav
                .map(
                  (item) => `
                <a class="nav-link${activePath === item.href ? " active" : ""}" href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>
              `
                )
                .join("")}
            </div>

            <button type="button" id="theme-toggle" class="icon-btn" aria-label="Toggle color theme">
              ${icons.sun}
              ${icons.moon}
            </button>

            <button
              type="button"
              id="mobile-menu-toggle"
              class="icon-btn mobile-menu-btn"
              aria-label="Toggle navigation menu"
              aria-expanded="false"
              aria-controls="mobile-drawer"
            >
              ${icons.menu}
            </button>
          </div>
        </nav>

        <div id="mobile-drawer" class="mobile-drawer" aria-label="Mobile Navigation">
          ${siteData.nav
            .map(
              (item) => `
            <a class="nav-link${activePath === item.href ? " active" : ""}" href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>
          `
            )
            .join("")}
        </div>
      </div>
    </header>

    <main id="main-content" class="site-main">
      <div class="container">
        ${bodyHtml}
      </div>
    </main>

    <footer class="site-footer">
      <div class="container footer-inner">
        <span>© ${new Date().getFullYear()} ${escapeHtml(siteData.name)}</span>
        <div class="footer-links">
          ${siteData.contacts
            .map(
              (c) => `
            <a href="${escapeHtml(c.href)}"${c.external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${escapeHtml(c.label)}</a>
          `
            )
            .join("")}
        </div>
      </div>
    </footer>
  </div>

  <div id="site-toast" class="toast" role="status" aria-live="polite"></div>

  <script src="/assets/js/app.js" defer></script>
  ${
    siteData.analytics?.goatcounter
      ? `<script data-goatcounter="https://${escapeHtml(siteData.analytics.goatcounter)}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>`
      : ""
  }
</body>
</html>
`;
}
