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
  arrow,
  familyNames,
} = require("./components.cjs");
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
  return `<ol class="journal">${articles.map((a) => `<li><a href="/blog/${esc(a.slug)}.html"><time datetime="${esc(a.date)}">${esc(pretty(a.date))}</time><h3>${esc(a.title)}</h3>${arrow("↗")}</a></li>`).join("")}</ol>`;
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
    contact: true,
    content: `<div class="wrap"><section class="hero"><div><p class="kicker">Independent software studio</p><h1>The handoff,<br><em>handled.</em></h1><p class="lead">Share progress, collect documents and follow feedback. Choose a standalone app or one built for your Atlassian workspace.</p><div class="actions">${link("#cloud", "Browse cloud apps", "button", "↓")}${link("#jira", "Explore Jira apps", "textlink", "↓")}</div></div><figure class="plate"><img src="${home("imprint.svg")}" width="530" height="308" alt=""><figcaption class="caption"><span>Studio imprint</span><span>NoxVoid Software</span></figcaption></figure></section><section id="catalog" class="section">${heading("Product index", "Find your tool.", "Choose by where your team works. Standalone apps open in your browser; Marketplace apps live in your Atlassian workspace.")}${groups}</section><section class="section" aria-label="Recent articles">${heading("Studio journal", "From the workbench.")}${journalList(articles.slice(0, 3))}<div class="actions">${link(home("journal/"), "All articles")}</div></section></div>`,
  });
}
function detail(p, products) {
  const jira = p.family === "jira",
    links = [
      [p.url, jira ? "Atlassian Marketplace listing" : "Product website"],
    ];
  if (p.pricing) links.push([p.pricing, "Plans & pricing"]);
  if (p.kb) links.push([p.kb, "Knowledge base"]);
  if (p.docs) links.push(...p.docs);
  if (p.policySlug)
    links.push(
      ...docs.map(([k, n]) => [home(k + "-" + p.policySlug + ".html"), n]),
    );
  if (p.slug === "clientstatus")
    links.push(
      ["/clientstatus-monday-how-to-use.html", "monday.com integration guide"],
      [
        home("privacy-clientstatus-monday.html"),
        "monday.com integration policies",
      ],
    );
  if (p.slug === "collectly")
    links.push(["https://collectly.cloud/privacy", "Privacy policy"]);
  const sibling =
    p.slug === "collectly"
      ? products.find((x) => x.slug === "collectly-jira")
      : p.slug === "collectly-jira"
        ? products.find((x) => x.slug === "collectly")
        : null;
  return shell({
    title: p.name,
    canonical: p.canonical,
    description: p.short,
    content: `<div class="wrap">${crumbs(home("#" + p.family), familyNames[p.family])}<header class="product-intro"><div><div class="kicker">${esc(p.label)}</div><h1 class="detail-title">${esc(p.name)}</h1><p class="lead">${esc(p.short)}</p><div class="actions">${link(p.url, jira ? "View on Marketplace" : "Visit product website", "button", "↗")}${link("#workflow", "How it works", "textlink", "↓")}</div></div><aside class="spec" aria-label="Product information">${icon(p, true)}<dl><dt>Product family</dt><dd>${familyNames[p.family]}</dd><dt>Workflow</dt><dd>${esc(p.label)}</dd></dl></aside></header><section class="section" id="workflow">${heading("Product guide", "How it works.")}<ol class="features">${p.features.map(([name, copy], i) => `<li><span class="idx">0${i + 1}</span><h3>${esc(name)}</h3><p>${esc(copy)}</p></li>`).join("")}</ol></section><section class="section">${heading("Further reading", "Links & resources.")}${resources(links)}${sibling ? `<p class="mini-contact">Looking for the ${sibling.family === "jira" ? "Jira" : "standalone"} edition? <a href="${productHref(sibling)}">${esc(sibling.name)}</a>.</p>` : ""}</section></div>`,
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
function legal({ app, doc, description, updated, html, product }) {
  const file = doc[0] + "-" + app.slug + ".html";
  return shell({
    title: doc[1] + " | " + app.legalName,
    canonical: file,
    description,
    content: `<div class="wrap"><article class="readable">${crumbs(productHref(product), product.name)}<header><div class="kicker">Product policies</div><h1>${esc(doc[1])}</h1><p><strong>${esc(app.legalName)}</strong></p><p class="article-meta">Last modified <time datetime="${esc(updated)}">${esc(pretty(updated))}</time></p></header><div class="policy-body">${html}</div><hr>${resources(docs.map(([k, n]) => [home(k + "-" + app.slug + ".html"), n]))}</article></div>`,
  });
}
module.exports = { indexPage, detail, journal, legal, docs };
