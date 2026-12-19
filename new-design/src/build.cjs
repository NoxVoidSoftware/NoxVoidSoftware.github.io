"use strict";
const fs = require("node:fs"),
  path = require("node:path");
const matter = require("gray-matter");
const { generateImages } = require("./publication.cjs");
const { assets } = require("./assets.cjs");
const { marked } = require("marked");
const { buildLegalMarkdown } = require("../../scripts/lib/pages");
const {
  indexPage,
  detail,
  journal,
  legal,
  docs,
  readingPage,
} = require("./views.cjs");
const { articleBody, prose, dash } = require("./content.cjs");
const { assetHref } = require("./components.cjs");
const {
  BASE_URL,
  home,
  journalHref,
  guideFile,
  guideHref,
  productHref,
  articleHref,
  inheritPublicationMetadata,
  redirectPage,
  canonicalURL,
} = require("./release.cjs");
const catalog = require("./catalog.js");
const details = require("./details.json");
const root = path.resolve(__dirname, "../..");
const output = process.argv[2] && path.resolve(process.argv[2]);
if (
  output !== path.join(root, "_site") ||
  !fs.existsSync(path.join(output, "sitemap.xml"))
) {
  throw Error(
    "Run the normal build and assemble the existing _site files first",
  );
}
const src = (...parts) => path.join(root, ...parts);
const read = (file) => fs.readFileSync(file, "utf8");
const iso = (d) =>
  d instanceof Date ? d.toISOString().slice(0, 10) : String(d);
function emit(file, html) {
  let dst = path.join(output, file);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.writeFileSync(dst, html);
}
const sources = Object.fromEntries(
  fs
    .readdirSync(src("content", "apps"))
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      let a = JSON.parse(read(src("content", "apps", f)));
      return [a.slug, a];
    }),
);
const products = catalog.map((p) => {
  const extended = details[p.slug];
  if (!extended) throw Error(`Missing product detail for ${p.slug}`);
  if (!p.app) return { ...p, ...extended };
  const a = sources[p.app];
  if (!a || a.file !== p.canonical)
    throw Error(`Missing or renamed product ${p.slug}`);
  const url = "https://marketplace.atlassian.com/apps/" + p.id;
  const capabilities = extended.featureIndex.map((i) => [
    a.features[i].title,
    a.features[i].text,
  ]);
  // Explicit editorial corrections replace any stale limits from the same existing feature source.
  if (p.slug === "cyclepulse")
    capabilities[0] = [
      "Time in Status reports",
      "Compare how long issues wait in each status, and drill down to the issues behind a slow stage.",
    ];
  return {
    ...p,
    ...extended,
    icon: a.icon,
    kb: a.knowledgeBase,
    policySlug: a.slug,
    url,
    pricing: url + "?tab=pricing",
    capabilities,
  };
});
const articles = fs
  .readdirSync(src("content", "blog"))
  .filter((f) => f.endsWith(".md"))
  .map((f) => {
    const { data, content } = matter(read(src("content", "blog", f)));
    const slug = data.slug || f.slice(0, -3);
    return {
      slug,
      date: iso(data.date),
      title: dash(data.title),
      searchTitle: dash(data.seoTitle || data.title) + (data.category === "Product Release" ? " - Release Notes" : ""),
      cover: content.match(/!\[[^\]]*\]\(\.\.\/(assets\/[\w./-]+)\)/)?.[1],
      modified: iso(data.updated || data.date),
      description: dash(data.description),
      category: dash(data.category),
      readTime: dash(data.readTime),
      canonical: `blog/${slug}.html`,
    };
  })
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

const routes = new Map([
  ["/", home()],
  ["/blog.html", journalHref],
  ["/privacy.html", home("privacy.html")],
  [guideHref, guideHref],
]);
for (const p of products) routes.set("/" + p.canonical, productHref(p));
for (const a of articles) routes.set(articleHref(a), articleHref(a));
for (const app of Object.values(sources))
  for (const doc of docs) {
    const file = doc[0] + "-" + app.slug + ".html";
    routes.set("/" + file, home(file));
  }
const emitted = new Set();
const aliases = new Map([
  ["index.html", "index.html"],
  ["journal/index.html", "blog.html"],
  ["products/clientstatus/monday-guide/index.html", guideFile],
  ["privacy.html", "privacy.html"],
]);
function publish(file, html) {
  if (emitted.has(file)) throw Error(`Duplicate canonical page: ${file}`);
  const page = inheritPublicationMetadata(html, read(src(file)), file);
  if (!page.includes(`href="${canonicalURL(file)}"`))
    throw Error(`Mismatched canonical: ${file}`);
  emit(file, page);
  emitted.add(file);
}
publish("index.html", indexPage(products, articles));
publish("blog.html", journal(articles));
for (const a of articles) {
  // Use the canonical build output to share the exact Markdown rendering and image attributes.
  const body = articleBody(read(src(a.canonical)));
  aliases.set(`journal/${a.slug}/index.html`, a.canonical);
  publish(
    a.canonical,
    readingPage({
      ...a,
      facts: { article: a, category: a.category, modified: a.modified },
      crumb: [journalHref, "Studio journal"],
      kicker: a.category,
      metadata: a.readTime,
      html: prose(body, a.canonical, routes),
    }),
  );
}
for (const p of products) {
  if (p.app) {
    p.capabilityHtml = p.capabilities.map(([title, copy]) => [
      dash(title),
      prose(marked.parseInline(copy), p.canonical, routes),
    ]);
  }
  aliases.set(`products/${p.slug}/index.html`, p.canonical);
  publish(p.canonical, detail(p, products));
}
const privacy = read(src("privacy.html"));
const updated = privacy.match(/datetime="(\d{4}-\d{2}-\d{2})"/)?.[1];
if (!updated) throw Error("Missing date in canonical global privacy policy");
publish(
  "privacy.html",
  readingPage({
    canonical: "privacy.html",
    title: "Privacy & Cookie Policy",
    description:
      "How NoxVoid Software handles personal data and cookies on its website.",
    kicker: "Studio policy",
    facts: { category: "Studio policy", modified: updated },
    crumb: [home(), "Studio home"],
    date: updated,
    updated: true,
    legal: true,
    html: prose(articleBody(privacy), "privacy.html", routes),
  }),
);
const guide = read(src(guideFile));
const guideBody = guide.match(/<main>\s*<h1>([^<]+)<\/h1>([\s\S]+?)<\/main>/);
if (!guideBody)
  throw Error("Could not read ClientStatus monday.com integration guide");
publish(
  guideFile,
  readingPage({
    canonical: guideFile,
    title: dash(guideBody[1]),
    description: "Set up the ClientStatus client portal on a monday.com board.",
    kicker: "Integration guide",
    facts: { category: "Integration guide" },
    crumb: [productHref(products[0]), products[0].name],
    html: prose(guideBody[2], guideFile, routes),
  }),
);
for (const a of Object.values(sources)) {
  const product = products.find(
    (p) => p.app === a.slug || p.canonical === a.file,
  );
  if (!product) throw Error("Missing catalog mapping for " + a.slug);
  for (const doc of docs) {
    const file = doc[0] + "-" + a.slug + ".html";
    const { data, content } = matter(
      read(src("content", "legal", a.slug, doc[0] + ".md")),
    );
    const html = prose(
      marked.parse(
        buildLegalMarkdown(content, src("content", "legal", "_shared")),
      ),
      file,
      routes,
    );
    aliases.set(file, file);
    publish(
      file,
      legal({
        app: a,
        doc,
        description: dash(data.description),
        updated: iso(data.updated),
        html,
        product,
      }),
    );
  }
}
for (const [file, { source, previousPath }] of assets) {
  if (file !== "redirect.js") {
    // Older browser tabs may still request the original preview assets.
    fs.mkdirSync(path.join(output, "new-design"), { recursive: true });
    fs.copyFileSync(source, path.join(output, "new-design", file));
    if (previousPath)
      fs.copyFileSync(source, path.join(output, "new-design", previousPath));
  }
  fs.mkdirSync(path.join(output, "assets", "site"), { recursive: true });
  fs.copyFileSync(source, path.join(output, "assets", "site", file));
}
for (const [previewFile, canonicalFile] of aliases) {
  if (!emitted.has(canonicalFile))
    throw Error(`Alias to unknown page: ${canonicalFile}`);
  emit(
    path.join("new-design", previewFile),
    redirectPage(canonicalFile, assetHref("redirect.js")),
  );
}
generateImages(root, output);
const sitemap = read(path.join(output, "sitemap.xml"));
if (!sitemap.includes(`<loc>${BASE_URL}/</loc>`))
  throw Error("Missing homepage in sitemap");
for (const match of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
  const relative = new URL(match[1]).pathname.slice(1) || "index.html";
  const page = emitted.has(relative) && read(path.join(output, relative));
  if (!page || /<meta name="robots" content="noindex/i.test(page))
    throw Error(
      `Sitemap target must resolve to an indexable canonical page: ${match[1]}`,
    );
}
console.log(
  `Released ${emitted.size} canonical pages and ${aliases.size} preview aliases. Assets and non-site HTML retained.`,
);
