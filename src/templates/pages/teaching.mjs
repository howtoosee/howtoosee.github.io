import { siteData } from "../../data/site.mjs";
import { teachingData } from "../../data/teaching.mjs";
import { escapeHtml } from "../components.mjs";

export function renderTeachingPage() {
  const { recognition, courses } = teachingData;

  return {
    title: "Teaching",
    description: `Teaching experience of ${siteData.name} at NUS School of Computing.`,
    canonicalPath: "/teaching/",
    activePath: "/teaching/",
    bodyHtml: `
      <header class="page-header">
        <div>
          <h1 class="page-title">Teaching</h1>
          <p class="page-subtitle">Teaching assistantships at NUS School of Computing.</p>
        </div>
      </header>

      <div class="inline-note">
        <strong>${escapeHtml(recognition.title)}</strong> (${escapeHtml(recognition.date)}) — ${escapeHtml(recognition.summary)}
      </div>

      <section class="section">
        <div class="row-list" style="gap: 20px;">
          ${courses
            .map(
              (course) => `
            <article class="row-item row-item--wide">
              <div class="row-key">${escapeHtml(course.code)}</div>
              <div class="row-val">
                <p><strong>${escapeHtml(course.title)}</strong></p>
                ${course.terms
                  .map(
                    (term) => `<p>${escapeHtml(term.role)}, <em>${escapeHtml(term.period)}</em></p>`
                  )
                  .join("")}
              </div>
            </article>
          `
            )
            .join("")}
        </div>
      </section>
    `
  };
}
