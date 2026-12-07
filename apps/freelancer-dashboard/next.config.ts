import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/freelancer",
  images: {
    remotePatterns: [
      {
        hostname: "img.clerk.com*",
      },
    ],
  },
};

export default nextConfig;
