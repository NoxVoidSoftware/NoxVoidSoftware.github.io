"use strict";
const fs = require("node:fs"),
  path = require("node:path");
const matter = require("gray-matter");
const { marked } = require("marked");
const { buildLegalMarkdown } = require("../../scripts/lib/pages");
const { indexPage, detail, journal, legal, docs } = require("./views.cjs");
const catalog = require("./catalog.js");
const root = path.resolve(__dirname, "../..");
const output = process.argv[2] && path.resolve(process.argv[2]);
if (
  !output ||
  output === root ||
  path.basename(output) !== "new-design" ||
  output === path.dirname(__dirname)
)
  throw Error("Run node new-design/src/build.cjs _site/new-design");
function emit(file, html) {
  let dst = path.join(output, file);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.writeFileSync(dst, html);
}
const src = (...parts) => path.join(root, ...parts);
const read = (file) => fs.readFileSync(file, "utf8");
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
  if (!p.app) return p;
  const a = sources[p.app];
  if (!a || a.file !== p.canonical)
    throw Error(`Missing or renamed product ${p.slug}`);
  return {
    ...p,
    icon: a.icon,
    kb: a.knowledgeBase,
    policySlug: a.slug,
    url: "https://marketplace.atlassian.com/apps/" + p.id,
  };
});
// Change only displayed prose, not URL strings, ids, or original policy sources.
const dash = (s) =>
  s.replace(/[\u2013\u2014]|&(?:[mn]dash|#(?:8211|8212)|#x201[34]);/gi, "-");
function prose(html, canonical) {
  return html
    .split(/(<!--[\s\S]*?-->|<(?:[^<>"']|"[^"]*"|'[^']*')+>)/g)
    .map((s) => {
      if (!s.startsWith("<")) return dash(s);
      // Relative links in the published documents were written relative to the old site root.
      if (!/^<a\s/i.test(s)) return s;
      return s.replace(/\shref="([^"]*)"/i, (all, u) => {
        if (/^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(u)) return all;
        const link = new URL(
          u.replace(/&amp;/g, "&"),
          "https://noxvoidsoftware.github.io/" + canonical,
        );
        return (
          ' href="' +
          (link.pathname + link.search + link.hash).replace(/&/g, "&amp;") +
          '"'
        );
      });
    })
    .join("");
}
const iso = (d) =>
  d instanceof Date ? d.toISOString().slice(0, 10) : String(d);
const articles = fs
  .readdirSync(src("content", "blog"))
  .filter((f) => f.endsWith(".md"))
  .map((f) => {
    const { data } = matter(read(src("content", "blog", f)));
    return {
      slug: data.slug || f.slice(0, -3),
      date: iso(data.date),
      title: dash(data.title),
    };
  })
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
emit("index.html", indexPage(products, articles));
emit("journal/index.html", journal(articles));
for (const p of products)
  emit("products/" + p.slug + "/index.html", detail(p, products));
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
for (const f of ["styles.css", "imprint.svg"])
  fs.copyFileSync(path.join(__dirname, "../assets", f), path.join(output, f));
console.log(
  `Built preview: ${products.length} products, ${Object.keys(sources).length * docs.length} policies, ${articles.length} journal entries.`,
);
