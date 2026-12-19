"use strict";
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { BASE_URL, esc } = require("../../scripts/lib/layout");

const cards = new Map();
const orgId = BASE_URL + "/#organization";
const siteId = BASE_URL + "/#website";
const ref = (id) => ({ "@id": id });

function publication({canonical,title,description,product,article,category,modified}) {
  const url = BASE_URL + "/" + canonical;
  const slug = (canonical || "index.html").replace(/\.html$/, "").replaceAll("/", "--");
  const file = slug + ".png", image = BASE_URL + "/assets/site/share/" + file;
  const section = category || (product ? (product.family === "jira" ? "Atlassian Marketplace" : "Cloud software") : canonical === "blog.html" ? "Studio journal" : "Independent software studio");
  cards.set(file, {file,title,description,section,
    cover: product?.screenshot?.path || article?.cover,
    responsive: product?.screenshot && product.slug});
  const org = {"@type":"Organization","@id":orgId,name:"NoxVoid Software",url:BASE_URL+"/",logo:BASE_URL+"/assets/logo-512.png"};
  const site = {"@type":"WebSite","@id":siteId,name:"NoxVoid Software",url:BASE_URL+"/",publisher:ref(orgId)};
  const page = {"@type": canonical === "blog.html" ? "CollectionPage" : "WebPage","@id":url+"#webpage",url,name:title,description,inLanguage:"en",isPartOf:ref(siteId),image};
  if (modified || product?.contentUpdated) page.dateModified = modified || product.contentUpdated;
  const graph=[org,site,page];
  if (product) {
    const id=url+"#application";
    graph.push({"@type":"SoftwareApplication","@id":id,name:product.name,description,
      url:product.url,applicationCategory:"BusinessApplication",
      featureList:product.features.map(([label])=>label),publisher:ref(orgId),mainEntityOfPage:ref(page["@id"])});
    page.mainEntity=ref(id);
  } else if (article) {
    const id=url+"#article";
    graph.push({"@type":"BlogPosting","@id":id,headline:article.title,description,
      datePublished:article.date,dateModified:article.modified,image,author:ref(orgId),publisher:ref(orgId),
      mainEntityOfPage:ref(page["@id"])});
    page.mainEntity=ref(id);
  }
  const ld=JSON.stringify({"@context":"https://schema.org","@graph":graph}).replace(/</g,"\\u003c");
  const meta=(key,value)=>'<meta '+(key.startsWith("og:")?"property":"name")+'="'+key+'" content="'+esc(value)+'">';
  return [meta("og:site_name","NoxVoid Software"),meta("og:type",article?"article":"website"),
    meta("og:image",image),meta("og:image:type","image/png"),meta("og:image:width","1200"),meta("og:image:height","630"),
    meta("og:image:alt",title+" | NoxVoid Software"),meta("twitter:image",image),meta("twitter:image:alt",title+" | NoxVoid Software"),
    '<script type="application/ld+json">'+ld+'</script>'].join("\n");
}
function generateImages(root,out) {
  execFileSync(process.env.NOXVOID_PYTHON || "python3",[path.join(__dirname,"publication-images.py"),root,out],{
    input:JSON.stringify([...cards.values()]),stdio:["pipe","inherit","inherit"]});
}
module.exports={publication,generateImages};
