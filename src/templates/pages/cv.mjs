import { siteData } from "../../data/site.mjs";
import { cvData } from "../../data/cv.mjs";
import { publications } from "../../data/publications.mjs";
import { projects } from "../../data/projects.mjs";
import { escapeHtml, icons, renderProjectItem, renderPubItem } from "../components.mjs";

export function renderCvPage() {
  return {
    title: "Curriculum Vitae",
    description: `Curriculum Vitae of ${siteData.name} (${siteData.chineseName}).`,
    canonicalPath: "/cv/",
    activePath: "/cv/",
    bodyHtml: `
      <header class="page-header">
        <div>
          <h1 class="page-title">Curriculum Vitae</h1>
          <p class="page-subtitle">${escapeHtml(siteData.name)} · ${escapeHtml(siteData.role)}</p>
        </div>

        <div class="print-hide" style="display: flex; gap: 8px; flex-wrap: wrap;">
          <button
            type="button"
            class="action-btn"
            data-copy="${escapeHtml(siteData.email)}"
            data-copy-label="Email copied"
          >
            ${icons.copy}
            <span>${escapeHtml(siteData.email)}</span>
          </button>
          <button type="button" class="action-btn" onclick="window.print()">
            ${icons.printer}
            <span>Print / PDF</span>
          </button>
        </div>
      </header>

      <section class="section-plain">
        <div class="section-head">
          <h2 class="section-title">Basic Info</h2>
        </div>
        <div class="row-list">
          ${cvData.basicInfo
            .map(
              (row) => `
            <div class="row-item">
              <div class="row-key">${escapeHtml(row.key)}</div>
              <div class="row-val">${escapeHtml(row.value)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2 class="section-title">Education</h2>
        </div>
        <div class="entry-stack">
          ${cvData.education
            .map(
              (edu) => `
            <article>
              <div class="entry-head">
                <h3 class="entry-title">${escapeHtml(edu.degree)}</h3>
                <span class="entry-date">${escapeHtml(edu.period)}</span>
              </div>
              <p class="entry-meta-line">
                <span class="entry-company">${escapeHtml(edu.institution)}</span>
                ${
                  edu.expected
                    ? `<span class="entry-sep" aria-hidden="true">·</span><span class="entry-location">${escapeHtml(edu.expected)}</span>`
                    : ""
                }
              </p>
              <p class="entry-team">${escapeHtml(edu.program)}</p>
              ${
                edu.details?.length
                  ? `<ul class="clean-list">${edu.details.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}</ul>`
                  : ""
              }
            </article>
          `
            )
            .join("")}
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2 class="section-title">Publications</h2>
        </div>
        <div class="pub-list">
          ${publications.map((pub) => renderPubItem(pub)).join("")}
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2 class="section-title">Projects</h2>
        </div>
        <div class="pub-list">
          ${projects.map((proj) => renderProjectItem(proj)).join("")}
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2 class="section-title">Experience</h2>
        </div>
        <div class="entry-stack">
          ${cvData.experience
            .map(
              (exp) => `
            <article>
              <div class="entry-head">
                <h3 class="entry-title">${escapeHtml(exp.role)}</h3>
                <span class="entry-date">${escapeHtml(exp.period)}</span>
              </div>
              <p class="entry-meta-line">
                <span class="entry-company">${escapeHtml(exp.company)}</span>
                <span class="entry-sep" aria-hidden="true">·</span>
                <span class="entry-location">${escapeHtml(exp.location)}</span>
              </p>
              ${exp.team ? `<p class="entry-team">${escapeHtml(exp.team)}</p>` : ""}
              ${
                exp.detailsHtml?.length
                  ? `<ul class="clean-list">${exp.detailsHtml.map((d) => `<li>${d}</li>`).join("")}</ul>`
                  : ""
              }
            </article>
          `
            )
            .join("")}
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2 class="section-title">Skills</h2>
        </div>
        <div class="row-list">
          ${cvData.skills
            .map(
              (group) => `
            <div class="row-item">
              <div class="row-key">${escapeHtml(group.category)}</div>
              <div class="row-val">${escapeHtml(group.items.join(", "))}</div>
            </div>
          `
            )
            .join("")}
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
            <div class="row-item">
              <div class="row-key">${escapeHtml(award.date)}</div>
              <div class="row-val">${escapeHtml(award.text)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2 class="section-title">Languages</h2>
        </div>
        <div class="row-list">
          ${cvData.languages
            .map(
              (lang) => `
            <div class="row-item">
              <div class="row-key">${escapeHtml(lang.name)}</div>
              <div class="row-val">${escapeHtml(lang.level)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </section>
    `
  };
}
