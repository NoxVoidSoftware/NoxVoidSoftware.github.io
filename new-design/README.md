# NoxVoid site renderer

The approved redesign is the main site. This directory is named for the original design review; its source is not published. The existing public product, policy, blog, and guide URLs are canonical. Old `/new-design/` review URLs serve small static redirects with matching canonical tags and preserve query strings and fragments when JavaScript is available.

## Build exactly what Pages publishes

From the repository root:

```sh
npm ci
npm run build
mkdir -p _site
cp -r *.html blog assets styles.css robots.txt sitemap.xml llms.txt _site/
node new-design/src/build.cjs _site
```

The first build creates the existing article, policy, and metadata inputs. The release step then renders the new design at those established paths in `_site` without rewriting the inputs. Non-site files, including the verification HTML, and existing asset URLs remain available. The integration guide keeps its previous noindex setting.

## Where to edit

- `src/catalog.js` powers both the product index and product details; `src/details.json` holds product examples and onboarding. Jira Docs and icons come from `content/apps`.
- `src/views.cjs` defines the layouts. `src/components.cjs` owns the shared shell, cards, and navigation; `src/release.cjs` owns canonical routes and inherited publication metadata.
- Journal articles use the original Markdown build output. Product policies use the production Markdown include helper; website privacy and the monday.com guide reuse their original bodies.
- Production uses the existing consent script, tag manager configuration, and contact relay. CSS, images, and support scripts are published under `/assets/site/` with content-versioned URLs. Prior preview aliases and asset paths remain available for cached links.
- A standard Git revert and Pages redeploy restores the previous site's public output if needed.
