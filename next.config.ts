import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    ...(process.env.NODE_ENV === "production"
      ? {
          NEXT_PUBLIC_API_URL:
            process.env.NEXT_PUBLIC_API_URL ||
            "https://api-immigration.netlify.app",
        }
      : {}),
  },
  async rewrites() {
    return [
      {
        source: "/api/visas/:path*",
        destination:
          "https://api-immigration.netlify.app/api/visas/:path*", // Proxy to Express backend
      },
    ];
  },
};

export default nextConfig;

import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev());

