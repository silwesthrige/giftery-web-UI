import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `npm run build` writes a deployable site to ./out
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
