import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/agency",
  images: {
    remotePatterns: [
      {
        hostname: "img.clerk.com",
      },
      {
        hostname: "ik.imagekit.io",
      },
    ],
  },
};

export default nextConfig;
