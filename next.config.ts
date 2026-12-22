import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /blog became /insights on 2026-12-22. Keep old links (LinkedIn posts,
  // search results) working with permanent redirects.
  async redirects() {
    return [
      { source: "/blog", destination: "/insights", permanent: true },
      { source: "/blog/:slug([^.]+)", destination: "/insights/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
