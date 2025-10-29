import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    allowedDevOrigins: ["https://lissa-apostolic-inerrantly.ngrok-free.dev"], // keep whatever you already had here
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "scontent-ord5-1.xx.fbcdn.net",
      },
      {
        protocol: "https",
        hostname: "scontent-*.xx.fbcdn.net", // optional wildcard for other CDN regions
      },
    ],
  },
};

export default nextConfig;

