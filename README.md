# howtoosee.github.io

Personal academic website for **Xihao Chen (陈熙昊)**, built with a zero-dependency Node.js static site generator in a clean minimalist theme.

## Routes

| Route | Source | Description |
| --- | --- | --- |
| `/` | `src/templates/pages/home.mjs` | Bio, news, selected publications, and awards |
| `/publications-projects/` | `src/templates/pages/publications.mjs` | Filterable publication list with abstract/BibTeX drawers and other projects |
| `/cv/` | `src/templates/pages/cv.mjs` | Full academic Curriculum Vitae with print-friendly layout |
| `/teaching/` | `src/templates/pages/teaching.mjs` | NUS School of Computing teaching experience & TFS award |
| `/interests-and-hobbies/` | `src/templates/pages/interests.mjs` | Research areas and hobbies |

## Editing Content

All content is stored as structured ES modules in `src/data/`:

- `src/data/site.mjs`: Bio, contacts, news, awards, and interests
- `src/data/publications.mjs`: Publications, abstracts, BibTeX entries, PDF and code links
- `src/data/projects.mjs`: Course and thesis projects
- `src/data/cv.mjs`: Education, experience, skills, and languages
- `src/data/teaching.mjs`: Courses taught and Teaching Fellowship recognition

## Local Development

Requires **Node.js** (no `npm install` or Ruby dependencies needed):

```bash
# Build static output into _site/
npm run build

# Verify all generated HTML pages, links, and assets
npm test

# Start live-reloading local preview server on http://127.0.0.1:4000
npm run dev
```

## Deployment

Pushing to `master` triggers `.github/workflows/pages-deploy.yml`, which builds `_site/`, runs `npm test`, and deploys directly to GitHub Pages at `https://howtoosee.github.io`.
