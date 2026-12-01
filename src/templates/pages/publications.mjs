import { siteData } from "../../data/site.mjs";
import { publications } from "../../data/publications.mjs";
import { projects } from "../../data/projects.mjs";
import { renderProjectItem, renderPubItem } from "../components.mjs";

export function renderPublicationsPage() {
  const acceptedCount = publications.filter((p) => p.status === "accepted").length;
  const reviewCount = publications.filter((p) => p.status === "review").length;

  return {
    title: "Publications",
    description: `Publications and projects by ${siteData.name}.`,
    canonicalPath: "/publications-projects/",
    activePath: "/publications-projects/",
    bodyHtml: `
      <header class="page-header">
        <div>
          <h1 class="page-title">Publications</h1>
          <p class="page-subtitle">Papers, preprints, and research projects.</p>
        </div>
      </header>

      <section class="section-plain">
        <div class="filter-bar">
          <div class="filter-tabs" role="group" aria-label="Filter publications">
            <button type="button" class="filter-tab active" data-filter-status="all">All (${publications.length})</button>
            <button type="button" class="filter-tab" data-filter-status="accepted">Published (${acceptedCount})</button>
            <button type="button" class="filter-tab" data-filter-status="review">Preprints (${reviewCount})</button>
          </div>

          <input
            id="pub-search"
            class="filter-search"
            type="search"
            placeholder="Filter by title or venue..."
            aria-label="Filter publications"
            autocomplete="off"
          >
        </div>

        <div class="pub-list">
          ${publications.map((pub) => renderPubItem(pub, { enableFilterAttrs: true })).join("")}
        </div>
        <div id="pub-empty-state" class="empty-state hidden">No matching publications.</div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2 class="section-title">Other Projects</h2>
        </div>

        <div class="pub-list">
          ${projects.map((proj) => renderProjectItem(proj)).join("")}
        </div>
      </section>
    `
  };
}
