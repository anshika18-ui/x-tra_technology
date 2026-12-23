import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain HTML, CSS and JavaScript in ./out, ready for any web host.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
