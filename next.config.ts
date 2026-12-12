import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // /resume always points at the current résumé; /resume.pdf is the old site's address.
  async redirects() {
    return ["/resume", "/resume.pdf"].map((source) => ({
      source,
      destination: "/Haru-Sakai-Resume.pdf",
      permanent: false,
    }));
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
