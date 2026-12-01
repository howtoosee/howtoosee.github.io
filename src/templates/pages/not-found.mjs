export function renderNotFoundPage() {
  return {
    title: "404 — Page not found",
    description: "The requested page could not be found.",
    canonicalPath: "/404.html",
    activePath: "/404.html",
    bodyHtml: `
      <header class="page-header">
        <div>
          <h1 class="page-title">404 — Page not found</h1>
          <p class="page-subtitle">The page you requested does not exist.</p>
        </div>
      </header>
      <p style="margin-top: 24px;">
        <a href="/">← Back to home</a>
      </p>
    `
  };
}
