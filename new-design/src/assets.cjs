"use strict";

const { createHash } = require("node:crypto");
const { readFileSync } = require("node:fs");
const path = require("node:path");

const assetsDir = path.resolve(__dirname, "../assets");
// Preserve URLs emitted by the first fingerprinted preview for any cached HTML.
const legacyPaths = new Map([
  ["styles.css", "styles.1410df67b749.css"],
  ["interactions.js", "interactions.c61227e3e12f.js"],
  ["imprint.svg", "imprint.5b7642bfeda1.svg"],
]);
const assets = new Map(
  ["styles.css", "interactions.js", "imprint.svg", "redirect.js"].map(
    (file) => {
      const source = path.join(assetsDir, file);
      const hash = createHash("sha256")
        .update(readFileSync(source))
        .digest("hex")
        .slice(0, 12);
      const { name, ext } = path.parse(file);
      return [
        file,
        {
          source,
          previousPath: legacyPaths.get(file),
          versioned: `${name}${ext}?v=${hash}`,
        },
      ];
    },
  ),
);

function assetFilename(file) {
  const entry = assets.get(file);
  if (!entry) throw Error(`Unknown preview asset: ${file}`);
  return entry.versioned;
}

module.exports = { assets, assetFilename };
