"use strict";

const { createHash } = require("node:crypto");
const { readFileSync } = require("node:fs");
const path = require("node:path");

const assetsDir = path.resolve(__dirname, "../assets");
const assets = new Map(
  ["styles.css", "interactions.js", "imprint.svg"].map((file) => {
    const source = path.join(assetsDir, file);
    const hash = createHash("sha256").update(readFileSync(source)).digest("hex").slice(0, 12);
    const { name, ext } = path.parse(file);
    return [file, { source, fingerprinted: `${name}.${hash}${ext}` }];
  }),
);

function assetFilename(file) {
  const entry = assets.get(file);
  if (!entry) throw Error(`Unknown preview asset: ${file}`);
  return entry.fingerprinted;
}

module.exports = { assets, assetFilename };
