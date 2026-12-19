# NoxVoid site renderer

The approved redesign is the main site. This directory is named for the original design review; its source is not published. The existing public product, policy, blog, and guide URLs are canonical. Old `/new-design/` review URLs serve small static redirects with matching canonical tags and preserve query strings and fragments when JavaScript is available.

## Build exactly what Pages publishes

From the repository root:

```sh
python3 -m venv .venv && . .venv/bin/activate
python -m pip install Pillow==12.2.0  # requires a DejaVu Sans or Arial system font
npm ci
npm run build
mkdir -p _site
cp -r *.html blog assets styles.css robots.txt sitemap.xml llms.txt _site/
node new-design/src/build.cjs _site
```

The first build creates the existing article, policy, and metadata inputs. The release step then renders the new design at those established paths in `_site` without rewriting the inputs. Non-site files, including the verification HTML, and existing asset URLs remain available. The integration guide keeps its previous noindex setting.

## Where to edit

- `src/catalog.js` powers both the product index and product details; `src/details.json` holds product examples and onboarding. Jira Docs and icons come from `content/apps`.
- `src/views.cjs` defines the layouts. `src/components.cjs` owns the shared shell, cards, and navigation; `src/release.cjs` owns canonical routes, redirects and preserved consent/verification tags.
- Search titles, structured data and share cards are generated from the same route facts in `src/publication.cjs`. Catalog `contentUpdated` is the date of the last meaningful change to that product, not the last deployment. Set `updated` in article front matter for material updates and leave legal effective dates untouched.
- Journal articles use the original Markdown build output. Product policies use the production Markdown include helper; website privacy and the monday.com guide reuse their original bodies.
- Production uses the existing consent script, tag manager configuration, and contact relay. CSS, images, and support scripts are published under `/assets/site/` with content-versioned URLs. Prior preview aliases and asset paths remain available for cached links.
- A standard Git revert and Pages redeploy restores the previous site's public output if needed.
