import { siteData } from "../../data/site.mjs";
import { publications } from "../../data/publications.mjs";
import { escapeHtml, renderContactIcon, renderPubItem } from "../components.mjs";

export function renderHomePage() {
  const selectedPubs = publications.slice(0, 5);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteData.name,
    alternateName: siteData.chineseName,
    url: siteData.url,
    image: `${siteData.url}${siteData.avatar}`,
    jobTitle: siteData.role,
    email: siteData.email,
    affiliation: {
      "@type": "Organization",
      name: "National University of Singapore"
    },
    sameAs: siteData.contacts.filter((c) => c.external).map((c) => c.href)
  };

  return {
    title: siteData.name,
    description: siteData.description,
    canonicalPath: "/",
    activePath: "/",
    structuredData,
    bodyHtml: `
      <section class="intro-grid">
        <div>
          <h1 class="intro-title">
            ${escapeHtml(siteData.name)}
            <span class="intro-hanzi">( ${escapeHtml(siteData.chineseName)} )</span>
          </h1>
          <p class="intro-subtitle">${escapeHtml(siteData.role)}</p>

          <div class="contact-row">
            ${siteData.contacts
              .map(
                (c) => `
              <a class="contact-link" href="${escapeHtml(c.href)}"${c.external ? ' target="_blank" rel="noopener noreferrer"' : ""}>
                ${renderContactIcon(c.id)}
                <span>${escapeHtml(c.label)}</span>
              </a>
            `
              )
              .join("")}
          </div>
        </div>

        <div class="portrait-box">
          <img
            src="${escapeHtml(siteData.avatar)}"
            alt="${escapeHtml(siteData.name)}"
            width="160"
            height="160"
            loading="eager"
            decoding="async"
          >
        </div>
      </section>

      <div class="bio-prose">
        ${siteData.bioParagraphs.map((p) => `<p>${p}</p>`).join("")}
      </div>

      <section class="section">
        <div class="section-head">
          <h2 class="section-title">News</h2>
        </div>

        <div class="row-list">
          ${siteData.news
            .map(
              (item) => `
            <article class="row-item">
              <div class="row-key">${escapeHtml(item.date)}</div>
              <div class="row-val">${escapeHtml(item.text)}</div>
            </article>
          `
            )
            .join("")}
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2 class="section-title">Selected Publications</h2>
          <a class="section-link" href="/publications-projects/">All publications →</a>
        </div>

        <div class="pub-list">
          ${selectedPubs.map((pub) => renderPubItem(pub)).join("")}
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2 class="section-title">Awards</h2>
        </div>

        <div class="row-list">
          ${siteData.awards
            .map(
              (award) => `
            <article class="row-item">
              <div class="row-key">${escapeHtml(award.date)}</div>
              <div class="row-val">${escapeHtml(award.text)}</div>
            </article>
          `
            )
            .join("")}
        </div>
      </section>
    `
  };
}
