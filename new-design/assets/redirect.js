"use strict";

const canonical = document.querySelector('link[rel="canonical"]');
if (canonical) {
  const { pathname } = new URL(canonical.href);
  if (!pathname.startsWith("/new-design/"))
    location.replace(pathname + location.search + location.hash);
}
