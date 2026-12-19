"use strict";
const fs = require("node:fs"),
  path = require("node:path");
const matter = require("gray-matter");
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
const { productHref, home } = require("./components.cjs");
const catalog = require("./catalog.js");
const details = require("./details.json");
const root = path.resolve(__dirname, "../..");
const output = process.argv[2] && path.resolve(process.argv[2]);
if (
  !output ||
  output === root ||
  path.basename(output) !== "new-design" ||
  output === path.dirname(__dirname)
)
  throw Error(
    "Run npm run build, then node new-design/src/build.cjs _site/new-design",
  );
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
    const { data } = matter(read(src("content", "blog", f)));
    const slug = data.slug || f.slice(0, -3);
    return {
      slug,
      date: iso(data.date),
      title: dash(data.title),
      description: dash(data.description),
      category: dash(data.category),
      readTime: dash(data.readTime),
      canonical: `blog/${slug}.html`,
    };
  })
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

const guideFile = "clientstatus-monday-how-to-use.html";
const guideRoute = "products/clientstatus/monday-guide/";
const routes = new Map([
  ["/", home()],
  ["/blog.html", home("journal/")],
  ["/privacy.html", home("privacy.html")],
  ["/" + guideFile, home(guideRoute)],
]);
for (const p of products) routes.set("/" + p.canonical, productHref(p));
for (const a of articles)
  routes.set("/" + a.canonical, home(`journal/${a.slug}/`));
for (const app of Object.values(sources))
  for (const doc of docs) {
    const file = doc[0] + "-" + app.slug + ".html";
    routes.set("/" + file, home(file));
  }
emit("index.html", indexPage(products, articles));
emit("journal/index.html", journal(articles));
for (const a of articles) {
  // Use the canonical build output to share the exact Markdown rendering and image attributes.
  const body = articleBody(read(src(a.canonical)));
  emit(
    `journal/${a.slug}/index.html`,
    readingPage({
      ...a,
      crumb: [home("journal/"), "Studio journal"],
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
  emit("products/" + p.slug + "/index.html", detail(p, products));
}
const privacy = read(src("privacy.html"));
const updated = privacy.match(/datetime="(\d{4}-\d{2}-\d{2})"/)?.[1];
if (!updated) throw Error("Missing date in canonical global privacy policy");
emit(
  "privacy.html",
  readingPage({
    canonical: "privacy.html",
    title: "Privacy & Cookie Policy",
    description:
      "How NoxVoid Software handles personal data and cookies on its website.",
    kicker: "Studio policy",
    crumb: [home(), "Studio home"],
    date: updated,
    updated: true,
    interaction: true,
    privacyNote: true,
    legal: true,
    html: prose(articleBody(privacy), "privacy.html", routes),
  }),
);
const guide = read(src(guideFile));
const guideBody = guide.match(/<main>\s*<h1>([^<]+)<\/h1>([\s\S]+?)<\/main>/);
if (!guideBody)
  throw Error("Could not read ClientStatus monday.com integration guide");
emit(
  guideRoute + "index.html",
  readingPage({
    canonical: guideFile,
    title: dash(guideBody[1]),
    description: "Set up the ClientStatus client portal on a monday.com board.",
    kicker: "Integration guide",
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
    emit(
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
  // Stable asset paths let archived HTML fall back safely after a preview update.
  fs.copyFileSync(source, path.join(output, file));
  if (previousPath) fs.copyFileSync(source, path.join(output, previousPath));
}
console.log(
  `Built preview: ${products.length} products, ${Object.keys(sources).length * docs.length + 1} policies, ${articles.length} articles, one integration guide.`,
);
