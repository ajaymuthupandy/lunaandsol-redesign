import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Single static page: build to plain HTML/CSS/JS in out/, no server functions on Vercel
  output: "export",
  // Hide the floating dev-mode "N" badge, which sat over the footer on localhost
  devIndicators: false,
  images: {
    // Images are pre-sized WebP (scripts/optimize-images.mjs), so skip the
    // optimizer and its Vercel usage/cache entirely
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
