import type { NextConfig } from "next";

// GitHub Pages bir alt yoldan yayınlar; CI bu değişkeni verir, yerelde boş kalır.
const basePath = process.env.PAGES_BASE_PATH ?? "";
// Paylaşım ve site haritası linkleri için mutlak adres (CI verir).
const siteUrl = process.env.SITE_URL ?? "http://localhost:8731";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_SITE_URL: siteUrl + basePath },
  images: { unoptimized: true },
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
