import type { NextConfig } from "next";

/**
 * Armor Floors Systems — static export for GitHub Pages.
 * Serving at domain root (armorfloorsystems.com) since cutover; basePath must stay ""
 * here and in lib/imageLoader.ts + lib/asset.ts, with public/CNAME present.
 */
const repoBase = "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: repoBase,
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./lib/imageLoader.ts",
  },
};

export default nextConfig;
