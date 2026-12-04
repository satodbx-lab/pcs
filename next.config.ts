import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/consultation",
        destination: "/consultation/apply",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
