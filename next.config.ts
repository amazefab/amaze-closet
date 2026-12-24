import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  // The captured pages request optimized images; serve the originals.
  async rewrites() {
    return { beforeFiles: [{ source: "/_next/image", destination: "/api/img" }], afterFiles: [], fallback: [] };
  },
};

export default nextConfig;
