const base = "https://noxvoidsoftware.github.io";
const dash = (s) =>
  String(s ?? "").replace(
    /[\u2013\u2014]|&(?:[mn]dash|#(?:8211|8212)|#x201[34]);/gi,
    "-",
  );
const tags = /(<!--[\s\S]*?-->|<(?:[^<>"']|"[^"]*"|'[^']*')+>)/g;
const anchored = {
  "#products": "#cloud",
  "#atlassian": "#jira",
  "#contact": "#support",
};
function articleBody(html) {
  const opening = /<div class="article-content">/.exec(html);
  if (!opening) throw Error("Source article has no article-content block");
  let nesting = 1;
  let start = opening.index + opening[0].length;
  let consumed = 0;
  for (const token of html.slice(start).split(tags)) {
    if (/^<div(?:\s|>)/i.test(token)) nesting++;
    if (/^<\/div\s*>/i.test(token) && --nesting === 0)
      return html.slice(start, start + consumed);
    consumed += token.length;
  }
  throw Error("Source article ended before article-content was closed");
}
function prose(html, canonical, routes) {
  if (/<(?:script|iframe|object|embed)\b/i.test(html))
    throw Error(`Unexpected embedded code in ${canonical}`);
  const origin = base + "/" + canonical;
  return html
    .split(tags)
    .map((token) => {
      if (!token.startsWith("<")) return dash(token);
      const isAnchor = /^<a\s/i.test(token);
      const isAsset = /^<(img|source)\s/i.test(token);
      if (!isAnchor && !isAsset) return token;
      return token.replace(
        /\s(href|src)="([^"]*)"/gi,
        (original, attr, value) => {
          if (!value || value.startsWith("#")) return original;
          const link = new URL(value.replace(/&amp;/g, "&"), origin);
          if (link.origin !== base) return original;
          const canonicalPath =
            link.pathname === "/index.html" ? "/" : link.pathname;
          const route = isAnchor && routes.get(canonicalPath);
          const hash =
            route === "/new-design/"
              ? anchored[link.hash] || link.hash
              : link.hash;
          if (isAnchor && !route && !link.pathname.startsWith("/assets/"))
            throw Error(
              `No preview route for ${link.pathname} linked by ${canonical}`,
            );
          const destination = (route || link.pathname) + link.search + hash;
          return ` ${attr}="${destination.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"`;
        },
      );
    })
    .join("");
}
module.exports = { articleBody, prose, dash };
