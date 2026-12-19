const { esc } = require("../../scripts/lib/layout");
const { publication } = require("./publication.cjs");
const { assetFilename } = require("./assets.cjs");
const familyNames = {
  cloud: "Standalone cloud apps",
  jira: "Atlassian Marketplace apps",
};
const {
  BASE_URL,
  headMarker,
  home,
  journalHref,
  productHref,
} = require("./release.cjs");
function arrow(dir = "→") {
  const angle = { "→": 0, "↗": -45, "↓": 90, "←": 180 }[dir] ?? 0;
  return (
    '<svg class="arrow" aria-hidden="true" focusable="false" width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path transform="rotate(' +
    angle +
    ' 8 8)" d="M2.5 8h10M8 3.5l4.5 4.5L8 12.5"/></svg>'
  );
}
function link(href, label, cls = "textlink", dir = "→") {
  return `<a class="${cls}" href="${esc(href)}">${esc(label)} ${arrow(dir)}</a>`;
}
const contactTopic = (product) => product.canonical.replace(/\.html$/, "");
const supportHref = (product) =>
  home(
    product
      ? `?product=${encodeURIComponent(contactTopic(product))}#support`
      : "#support",
  );
const assetHref = (file) => "/assets/site/" + assetFilename(file);
const brand = () =>
  `<a class="brand" href="${home()}" aria-label="NoxVoid Software home"><img src="/assets/logo.svg" width="33" height="33" alt=""><span>NoxVoid<span class="light"> Software</span></span></a>`;
function shell({
  title,
  description,
  canonical,
  content,
  facts = {},
  supportProduct = null,
  interaction = false,
}) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light"><meta name="theme-color" content="#f8f7f1"><meta name="description" content="${esc(description)}"><link rel="canonical" href="${BASE_URL}/${esc(canonical)}"><link rel="describedby" href="${BASE_URL}/llms.txt"><meta property="og:url" content="${BASE_URL}/${esc(canonical)}"><meta property="og:title" content="${esc(title)} | NoxVoid Software"><meta property="og:description" content="${esc(description)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)} | NoxVoid Software"><meta name="twitter:description" content="${esc(description)}">${publication({canonical,title,description,...facts})}${headMarker}<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png"><link rel="stylesheet" href="${assetHref("styles.css")}"><title>${esc(title)} | NoxVoid Software</title></head><body><a class="skip" href="#main">Skip to content</a><header class="header"><div class="wrap bar">${brand()}<nav aria-label="Primary"><a href="${home("#catalog")}">Products</a><a href="${journalHref}">Journal</a><a href="${supportHref(supportProduct)}" class="nav-support">Support</a></nav></div></header><main id="main" tabindex="-1">${content}</main><footer><div class="wrap">${brand()}<nav class="footnav" aria-label="Footer"><a href="${journalHref}">Journal</a><a href="${home("privacy.html")}">Privacy &amp; cookies</a><button type="button" class="cookie-settings-link" data-cookie-settings>Cookie settings</button><a href="${supportHref(supportProduct)}">Support</a><a href="https://github.com/NoxVoidSoftware">GitHub ${arrow("↗")}</a></nav></div></footer>${interaction ? `<script defer src="${assetHref("interactions.js")}"></script>` : ""}</body></html>`;
}
function icon(p, large = false) {
  const lines = {
    clientstatus: '<path d="M7 25h5l4-9 4 5 5-11h5"/>',
    collectly: '<path d="M8 13h8l2 3h10v12H8z"/><path d="m14 21 3 3 6-7"/>',
    caseforge:
      '<path d="M10 7h12l5 5v18H10z"/><path d="M21 7v7h6M14 20h9m-9 4h7"/>',
  };
  const colors = {
    clientstatus: ["#dfebe3", "#285e52"],
    collectly: ["#f5e6ca", "#815428"],
    caseforge: ["#e8e6f4", "#58517d"],
  };
  const [bg, ink] = colors[p.slug] || [];
  const body = p.icon
    ? `<img src="/${esc(p.icon)}" alt="" width="39" height="39">`
    : `<svg aria-hidden="true" viewBox="0 0 36 36"><rect width="36" height="36" rx="8" fill="${bg}"/><g fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${lines[p.slug]}</g></svg>`;
  return `<div aria-hidden="true" class="icon${large ? " large" : ""}">${body}</div>`;
}
function card(p) {
  return `<li><a class="card" href="${productHref(p)}">${icon(p)}<span class="meta">${esc(p.label)}</span><h4>${esc(p.name)}</h4><p>${esc(p.short)}</p><span class="card-action">Explore product ${arrow()}</span></a></li>`;
}
function resources(items) {
  return `<ul class="resources">${items.map(([href, label]) => `<li><a href="${esc(href)}">${esc(label)} ${arrow(href.startsWith("http") ? "↗" : "→")}</a></li>`).join("")}</ul>`;
}
const crumbs = (href, label) =>
  `<p class="crumb"><a href="${esc(href)}">${arrow("←")} ${esc(label)}</a></p>`;
const heading = (over, title, desc = "") =>
  `<div class="section-heading"><div><span class="kicker">${esc(over)}</span><h2>${esc(title)}</h2></div>${desc ? `<p>${esc(desc)}</p>` : ""}</div>`;
module.exports = {
  esc,
  link,
  home,
  shell,
  card,
  icon,
  resources,
  crumbs,
  heading,
  productHref,
  assetHref,
  supportHref,
  contactTopic,
  arrow,
  familyNames,
};
