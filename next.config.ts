import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "next.open-store.io",
      },
    ],
  },
};

export default nextConfig;
