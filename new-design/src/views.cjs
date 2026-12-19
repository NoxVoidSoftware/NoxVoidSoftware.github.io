const {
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
  previewAsset,
  arrow,
  familyNames,
} = require("./components.cjs");
const { support } = require("./support.cjs");
const docs = [
  ["privacy", "Privacy policy"],
  ["terms", "Terms of use"],
  ["security", "Security"],
];
const pretty = (iso) =>
  new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso + "T00:00:00Z"));
function journalList(articles) {
  return `<ol class="journal">${articles.map((a) => `<li><a href="${home(`journal/${esc(a.slug)}/`)}"><time datetime="${esc(a.date)}">${esc(pretty(a.date))}</time><h3>${esc(a.title)}</h3>${arrow("→")}</a></li>`).join("")}</ol>`;
}
function indexPage(products, articles) {
  const groups = Object.entries(familyNames)
    .map(
      ([id, fam], i) =>
        `<section class="group ${id}" id="${id}" aria-labelledby="heading-${id}"><h3 class="group-title" id="heading-${id}"><span class="idx" aria-hidden="true">${i ? "02" : "01"}</span>${fam}</h3><ul class="cards">${products
          .filter((p) => p.family === id)
          .map(card)
          .join("")}</ul></section>`,
    )
    .join("");
  return shell({
    title: "Independent software studio",
    canonical: "",
    description:
      "Standalone cloud tools for client work and Atlassian Marketplace apps built by NoxVoid Software.",
    interaction: true,
    content: `<div class="wrap"><section class="hero"><div><p class="kicker">Independent software studio</p><h1>The handoff,<br><em>handled.</em></h1><p class="lead">Share progress, collect documents and follow feedback. Choose a standalone app or one built for your Atlassian workspace.</p><div class="actions">${link("#cloud", "Browse cloud apps", "button", "↓")}${link("#jira", "Explore Jira apps", "textlink", "↓")}</div></div><figure class="plate"><img src="${previewAsset("imprint.svg")}" width="530" height="308" alt=""><figcaption class="caption"><span>Studio imprint</span><span>NoxVoid Software</span></figcaption></figure></section><section id="catalog" class="section">${heading("Product index", "Find your tool.", "Choose by where your team works. Standalone apps open in your browser; Marketplace apps live in your Atlassian workspace.")}${groups}</section><section class="section" aria-label="Recent articles">${heading("Studio journal", "From the workbench.")}${journalList(articles.slice(0, 3))}<div class="actions">${link(home("journal/"), "All articles")}</div></section></div>${support(products)}`,
  });
}
function journal(articles) {
  return shell({
    title: "Studio journal",
    canonical: "blog.html",
    description:
      "Product releases and practical guides from the NoxVoid Software studio.",
    content: `<div class="wrap">${crumbs(home(), "Studio home")}<header class="journal-heading"><div class="kicker">Studio journal</div><h1>From the workbench.</h1><p class="lead journal-intro">Product releases and practical guides from the studio.</p></header>${journalList(articles)}<div class="section">${link(home("#catalog"), "Back to products", "textlink", "←")}</div></div>`,
  });
}
function detail(p, products) {
  const jira = p.family === "jira";
  const openLabel = jira ? "Open in Marketplace" : "Open " + p.name;
  const links = [
    [p.url, jira ? "Atlassian Marketplace listing" : "Product website"],
  ];
  if (p.pricing) links.push([p.pricing, "Plans & pricing"]);
  if (p.kb) links.push([p.kb, "Knowledge base"]);
  if (p.privacy) links.push([p.privacy, "Privacy policy"]);
  if (p.policySlug)
    links.push(
      ...docs.map(([k, n]) => [home(k + "-" + p.policySlug + ".html"), n]),
    );
  if (p.slug === "clientstatus")
    links.push(
      [
        home("products/clientstatus/monday-guide/"),
        "monday.com integration guide",
      ],
      [
        home("privacy-clientstatus-monday.html"),
        "monday.com integration policies",
      ],
    );
  const sibling =
    p.slug === "collectly"
      ? products.find((x) => x.slug === "collectly-jira")
      : p.slug === "collectly-jira"
        ? products.find((x) => x.slug === "collectly")
        : null;
  const steps = (entries) =>
    `<ol class="features">${entries.map(([name, copy], i) => `<li><span class="idx" aria-hidden="true">0${i + 1}</span><h3>${esc(name)}</h3><p>${esc(copy)}</p></li>`).join("")}</ol>`;
  const capabilities =
    p.capabilityHtml ||
    p.capabilities.map(([title, copy]) => [title, esc(copy)]);
  const tiles = (entries) =>
    `<ul class="detail-tiles">${entries.map(([name, html]) => `<li><h3>${esc(name)}</h3><p>${html}</p></li>`).join("")}</ul>`;
  const quick = [
    [
      p.kb ||
        (p.slug === "clientstatus"
          ? home("products/clientstatus/monday-guide/")
          : "#setup"),
      p.kb
        ? "Docs"
        : p.slug === "clientstatus"
          ? "monday.com Docs"
          : "Setup guide",
    ],
    p.pricing ? [p.pricing, "Pricing"] : [p.url, "Official product site"],
  ];
  if (p.slug === "caseforge")
    links.push([home("privacy.html"), "Studio privacy policy"]);
  const preview = p.screenshot
    ? `<figure class="product-screenshot"><img src="/${esc(p.screenshot.path)}" alt="${esc(p.screenshot.alt)}" width="1840" height="900" loading="lazy" decoding="async"><figcaption>${esc(p.screenshot.caption)}</figcaption></figure>`
    : "";
  return shell({
    title: p.name,
    canonical: p.canonical,
    description: p.short,
    content: `<div class="wrap">${crumbs(home("#catalog"), "All products")}
    <header class="product-intro"><div><p class="kicker">${esc(familyNames[p.family])} / ${esc(p.label)}</p><h1 class="detail-title">${esc(p.name)}</h1><p class="lead">${esc(p.short)}</p>
    <div class="actions">${link(p.url, openLabel, "button", "↗")}${link("#workflow", "How it works", "textlink", "↓")}</div>
    ${resources(quick)}</div>
    <aside class="spec" aria-label="Product information">${icon(p, true)}<dl><dt>Works with</dt><dd>${esc(p.platform)}</dd><dt>For example</dt><dd>${esc(p.scenarios[0][1])}</dd></dl></aside></header>
    <section class="section" id="workflow">${heading("Product guide", "How it works.")}${steps(p.features)}${preview}</section>
    <section class="section" id="capabilities">${heading("Capabilities", "What you can do.")}${tiles(capabilities)}</section>
    <section class="section" id="use-cases">${heading("Use cases", "Where it fits.")}${tiles(p.scenarios.map(([title, copy]) => [title, esc(copy)]))}</section>
    <section class="section" id="setup">${heading("Set up", "Get started.")}<ol class="setup-steps">${p.setup.map((copy) => `<li>${esc(copy)}</li>`).join("")}</ol><p class="actions">${link(p.kb || p.url, p.kb ? "Read the setup docs" : openLabel, "button", "↗")}</p></section>
    <section class="section" id="resources">${heading("Further reading", "Links & resources.")}${resources(links)}${sibling ? `<p class="mini-contact">Looking for the ${sibling.family === "jira" ? "Jira" : "standalone"} edition? <a href="${productHref(sibling)}">${esc(sibling.name)}</a>.</p>` : ""}</section></div>`,
  });
}
function readingPage({
  title,
  description,
  canonical,
  html,
  crumb,
  kicker,
  date,
  metadata,
  updated = false,
  legal = false,
  privacyNote = false,
  interaction = false,
  subtitle = "",
  links = [],
}) {
  const meta = [
    date
      ? `${updated ? "Last modified " : ""}<time datetime="${esc(date)}">${esc(pretty(date))}</time>`
      : "",
    metadata ? esc(metadata) : "",
  ]
    .filter(Boolean)
    .join(' <span aria-hidden="true">·</span> ');
  return shell({
    title,
    description,
    canonical,
    interaction,
    content: `<div class="wrap"><article class="readable">${crumbs(...crumb)}<header><p class="kicker">${esc(kicker)}</p><h1>${esc(title)}</h1>${subtitle ? `<p><strong>${esc(subtitle)}</strong></p>` : ""}${meta ? `<p class="article-meta">${meta}</p>` : ""}</header>${privacyNote ? `<p class="policy-note" id="preview-privacy-note" tabindex="-1">This is the existing site policy. This design preview does not load analytics or marketing cookies. Sending the contact form still uses the same service described below. To change settings for the current site, use the “View current site” link above.</p>` : ""}<div class="${legal ? "policy-body" : "reading-body"}">${html}</div>${links.length ? `<hr>${resources(links)}` : ""}</article></div>`,
  });
}
function legal({ app, doc, description, updated, html, product }) {
  return readingPage({
    title: doc[1],
    subtitle: app.legalName,
    canonical: doc[0] + "-" + app.slug + ".html",
    description,
    crumb: [productHref(product), product.name],
    kicker: "Product policies",
    date: updated,
    updated: true,
    legal: true,
    html,
    links: docs.map(([k, n]) => [home(k + "-" + app.slug + ".html"), n]),
  });
}
module.exports = { indexPage, detail, journal, legal, docs, readingPage };
