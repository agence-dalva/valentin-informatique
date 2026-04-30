import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "le-cdn.website-editor.net",
      },
    ],
  },
};

export default nextConfig;
