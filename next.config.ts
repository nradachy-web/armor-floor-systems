import type { NextConfig } from "next";

/**
 * Armor Floors Systems — static export for GitHub Pages.
 * Served as a project page at /armor-floor-systems for preview, so basePath matches.
 * At domain cutover to armorfloorsystems.com (root), set basePath to "" here and in
 * lib/imageLoader.ts + lib/asset.ts, and add public/CNAME.
 */
const repoBase = "/armor-floor-systems";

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
