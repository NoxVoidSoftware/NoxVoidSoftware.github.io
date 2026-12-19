"use strict";
const { BASE_URL, CONSENT_SNIPPET, esc } = require("../../scripts/lib/layout");

const home = (part = "") => "/" + part;
const journalHref = "/blog.html";
const guideFile = "clientstatus-monday-how-to-use.html";
const guideHref = home(guideFile);
const productHref = (product) => home(product.canonical);
const articleHref = (article) => home(article.canonical);

const headMarker = "<!-- Inherit canonical publication metadata -->";
const canonicalURL = (file) =>
  BASE_URL + (file === "index.html" ? "/" : home(file));

function inheritPublicationMetadata(page, legacy, route) {
  if (!page.includes(headMarker))
    throw Error(`Missing metadata marker: ${route}`);
  const metadata = [];
  if (legacy.includes("gtm.js?id=GTM-M6N9TKNK")) {
    metadata.push(
      CONSENT_SNIPPET.replace(
        'src="assets/consent.js"',
        'src="/assets/consent.js"',
      ),
    );
  }
  // Existing noindex scope (in particular the monday.com guide) stays in effect.
  metadata.push(
    ...(legacy.match(
      /<meta name="(?:robots|google-site-verification)"[^>]*>/gi,
    ) || []),
  );
  // Preserve structured data and social cards that were already public. The SEO audit is separate.
  for (const match of legacy.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi,
  )) {
    JSON.parse(match[1]);
    metadata.push(match[0]);
  }
  const ogImage = legacy.match(
    /<meta property="og:image" content="([^"]*)"/i,
  )?.[1];
  const ogType =
    legacy.match(/<meta property="og:type" content="([^"]*)"/i)?.[1] ||
    "website";
  const image = ogImage || `${BASE_URL}/assets/logo-512.png`;
  metadata.push(
    `<meta property="og:type" content="${esc(ogType)}"><meta property="og:image" content="${esc(image)}"><meta name="twitter:image" content="${esc(image)}">`,
  );
  return page.replace(headMarker, () => metadata.join("\n"));
}

function redirectPage(canonical, redirectAsset) {
  const title = "This page has moved | NoxVoid Software";
  const location = esc(canonicalURL(canonical));
  const destination = esc(canonical === "index.html" ? "/" : home(canonical));
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,follow"><link rel="canonical" href="${location}"><script src="${esc(redirectAsset)}"></script><meta http-equiv="refresh" content="0;url=${destination}"><title>${title}</title></head>
<body><p>The preview is now the main site. <a href="${destination}">Continue to NoxVoid Software</a>.</p></body></html>`;
}

module.exports = {
  BASE_URL,
  home,
  journalHref,
  guideFile,
  guideHref,
  productHref,
  articleHref,
  headMarker,
  inheritPublicationMetadata,
  redirectPage,
  canonicalURL,
};
