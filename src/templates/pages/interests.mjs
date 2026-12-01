import { siteData } from "../../data/site.mjs";
import { escapeHtml } from "../components.mjs";

export function renderInterestsPage() {
  const { research, hobbies } = siteData.interests;

  return {
    title: "Interests",
    description: `Research interests and hobbies of ${siteData.name}.`,
    canonicalPath: "/interests-and-hobbies/",
    activePath: "/interests-and-hobbies/",
    bodyHtml: `
      <header class="page-header">
        <div>
          <h1 class="page-title">Interests</h1>
          <p class="page-subtitle">Research areas and hobbies outside the lab.</p>
        </div>
      </header>

      <section class="section-plain">
        <div class="section-head">
          <h2 class="section-title">Research</h2>
        </div>
        <ul class="clean-list">
          ${research.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </section>

      <section class="section">
        <div class="section-head">
          <h2 class="section-title">Hobbies</h2>
        </div>
        <div class="row-list">
          ${hobbies
            .map(
              (group) => `
            <div class="row-item">
              <div class="row-key">${escapeHtml(group.group)}</div>
              <div class="row-val">${escapeHtml(group.items.join(" · "))}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </section>
    `
  };
}
