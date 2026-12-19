# Studio design preview

A parallel static site at `/new-design/`, never a redirect or experiment assignment. Current public pages, the sitemap, policy source text and their URLs stay unchanged. There are no tracking scripts or runtime dependencies in the preview.

## Build

From the repository root, run `npm ci`, `npm run build`, and `node new-design/src/build.cjs _site/new-design`. The usual Pages assembly copies the existing public files into `_site`; the preview command adds only its own subdirectory.

## Where to edit

- `src/catalog.js` is the preview catalog. Both the index cards and every product detail page use the same record; there are no per-product HTML files to hand-edit. Jira icons and documentation links come from the existing `content/apps` records. Plan limits are deliberately linked, not duplicated.
- `src/views.cjs` contains the home, detail, journal, and policy layouts. `src/components.cjs` owns the shared shell, cards, buttons, and links.
- The journal reads all existing article frontmatter in `content/blog` and links to the original articles. The 15 product and integration policy previews read the original Markdown through the production include/numbering helper. Only displayed long dashes are normalized; link destinations do not change.
- `assets` contains the responsive stylesheet and studio illustration. The header uses the established site logo.

Promoting this design to the root, redesigning full journal articles and changing legal or pricing policy are separate decisions.
