import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  async rewrites() {
    const clientUrl = process.env.CLIENT_URL ?? "http://localhost:3002";
    const freelancerUrl = process.env.FREELANCER_URL ?? "http://localhost:3001";
    const agencyUrl = process.env.AGENCY_URL ?? "http://localhost:3003";
    const adminUrl = process.env.ADMIN_URL ?? "http://localhost:3004";

    return [
      { source: "/client", destination: `${clientUrl}/client` },
      { source: "/client/:path*", destination: `${clientUrl}/client/:path*` },
      { source: "/freelancer", destination: `${freelancerUrl}/freelancer` },
      { source: "/freelancer/:path*", destination: `${freelancerUrl}/freelancer/:path*` },
      { source: "/agency", destination: `${agencyUrl}/agency` },
      { source: "/agency/:path*", destination: `${agencyUrl}/agency/:path*` },
      { source: "/admin", destination: `${adminUrl}/admin` },
      { source: "/admin/:path*", destination: `${adminUrl}/admin/:path*` },
    ];
  },
};

export default nextConfig;
