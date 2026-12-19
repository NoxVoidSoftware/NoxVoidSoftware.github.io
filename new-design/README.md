# Studio design preview

A parallel static site at `/new-design/`, never a redirect or experiment assignment. Current public pages, the sitemap, policy source text and their URLs stay unchanged. There are no tracking scripts or external JavaScript dependencies. A small preview-only script sends the support form to the same relay as the current site.

## Build

From the repository root, run `npm ci`, `npm run build`, and `node new-design/src/build.cjs _site/new-design`. The usual Pages assembly copies the existing public files into `_site`; the preview command adds only its own subdirectory. Preview HTML uses content-versioned URLs for CSS, JavaScript and the imprint, so a new release never depends on a stale cached asset.

## Where to edit

- `src/catalog.js` is the preview catalog. Both the index cards and every product detail page use the same record; there are no per-product HTML files to hand-edit. Jira icons and documentation links come from the existing `content/apps` records. Plan limits are deliberately linked, not duplicated. `src/details.json` holds product-specific examples and setup steps; Jira capability details are selected from the existing product files. Each detail page has a real screenshot or an explicitly illustrative workflow. The Support links carry the selected product from the catalog into the existing form.
- `src/views.cjs` contains the home, detail, journal, and policy layouts. `src/components.cjs` owns the shared shell, cards, buttons, and links.
- The journal reads the existing article frontmatter in `content/blog` and wraps the canonical build output in the preview reading layout. The 15 app/integration policies use the production Markdown include helper; website privacy and the existing monday.com instructions use the same reading layout and reuse their source bodies. Displayed long dashes are normalized, and links to represented first-party pages use their preview counterparts.
- `assets` contains the responsive stylesheet and studio illustration. The header uses the established site logo.

Promoting this design to the root, changing legal or pricing policy are separate decisions.
