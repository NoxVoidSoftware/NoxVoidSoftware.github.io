"""Gate metadata in the final Pages artifact, not the legacy intermediate HTML."""
from html import unescape
from pathlib import Path
import json
import re
import sys
import xml.etree.ElementTree as ET
from urllib.parse import urlparse
from PIL import Image

root = Path(sys.argv[1])
ns = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
urls = [(u.findtext(ns+"loc"), u.findtext(ns+"lastmod")) for u in ET.parse(root/"sitemap.xml").getroot()]
assert len(urls) == len(set(u for u, _ in urls)), "duplicate sitemap URL"
titles, cards, apps, policies = set(), set(), [], []
for url, modified in urls:
    route = urlparse(url).path.strip("/") or "index.html"
    raw = (root/route).read_text()
    head = raw.split("</head>", 1)[0]
    assert len(re.findall('<link rel="canonical"', head)) == 1 and f'<link rel="canonical" href="{url}">' in head, route
    assert 'content="noindex' not in head and re.fullmatch(r"\d{4}-\d{2}-\d{2}", modified), route
    title = unescape(re.search(r"<title>(.*?)</title>", head).group(1))
    assert title not in titles, (route, title)
    titles.add(title)
    def tag(key):
        return unescape(re.search(r'<meta (?:name|property)="' + re.escape(key) + r'" content="([^"]*)"', head).group(1))
    assert tag("og:title") == tag("twitter:title") == title, route
    image = tag("og:image")
    assert image not in cards and image == tag("twitter:image"), route
    cards.add(image)
    assert tag("og:image:alt") and tag("twitter:image:alt") and tag("twitter:card") == "summary_large_image", route
    with Image.open(root/urlparse(image).path.lstrip("/")) as img:
        assert img.size == (int(tag("og:image:width")), int(tag("og:image:height"))) == (1200, 630), route
    scripts = re.findall(r'<script type="application/ld\+json">([\s\S]*?)</script>', head)
    assert len(scripts) == 1, route
    graph = json.loads(scripts[0])["@graph"]
    page = next(n for n in graph if n["@type"] in ("CollectionPage", "WebPage"))
    assert page["url"] == url and page["description"] == tag("description"), route
    if "dateModified" in page:
        assert page["dateModified"] == modified, (route, modified, page["dateModified"])
    if any(n["@type"] == "SoftwareApplication" for n in graph):
        apps.append(route)
        assert not any(key in scripts[0] for key in ('"highPrice"', '"offers"', '"aggregateRating"')), route
        assert ":" in title and "seconds" not in scripts[0].lower(), route
    if route.startswith(("security-", "terms-", "privacy-")):
        policies.append(route)
        assert title.count("|") == 2, route
    if route in ("wishly-jira.html", "domainguard-jira.html"):
        match = re.search(r'<img srcset="([^"]+)" sizes="[^"]+" src="([^"]+)" alt="[^"]+" width="1840" height="900"', raw)
        assert match, route
        widths = []
        for candidate in match[1].split(", "):
            name, width = candidate.split()
            with Image.open(root/name.lstrip("/")) as photo:
                assert photo.format == "WEBP" and photo.width == int(width.rstrip("w")), name
                widths.append(photo.width)
        assert widths == [400, 800, 1200, 1840], route
assert len(apps) == 7 and len(policies) == 15
guide = "clientstatus-monday-how-to-use.html"
assert not any(url.endswith("/"+guide) for url,_ in urls)
assert re.search(r'<meta name="robots" content="noindex', (root/guide).read_text(), re.I)
assert not re.search(r"within seconds|in seconds|100% Forge-native", (root/"llms.txt").read_text(), re.I)
print(f"Verified {len(urls)} canonical sitemap routes, {len(titles)} distinct titles and real share cards, {len(apps)} product graphs, {len(policies)} policies and the guide exclusion.")
