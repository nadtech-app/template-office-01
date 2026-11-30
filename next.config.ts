import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Source URLs end in .html; routes are generated without the suffix.
  rewrites: async () => [{ source: "/:path*/:slug.html", destination: "/:path*/:slug" }, { source: "/:slug.html", destination: "/:slug" }],
};

export default nextConfig;
