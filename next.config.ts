import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Fully static site: `npm run build` emits plain HTML/CSS into ./out
  output: "export",
  // Set by the GitHub Pages workflow; empty when served from the custom domain.
  basePath: process.env.PAGES_BASE_PATH || undefined,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
}

export default nextConfig
