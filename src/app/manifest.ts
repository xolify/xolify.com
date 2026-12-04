import type { MetadataRoute } from "next"

export const dynamic = "force-static"

const base = process.env.PAGES_BASE_PATH ?? ""

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Xolify",
    short_name: "Xolify",
    start_url: `${base}/`,
    display: "standalone",
    background_color: "#0b0f0d",
    theme_color: "#21b384",
    icons: [
      { src: `${base}/brand/xolify-app-icon-192.png`, sizes: "192x192", type: "image/png" },
      { src: `${base}/brand/xolify-app-icon-512.png`, sizes: "512x512", type: "image/png" },
      { src: `${base}/brand/xolify-mark.svg`, sizes: "any", type: "image/svg+xml" },
    ],
  }
}
