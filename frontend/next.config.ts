import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  turbopack: {},
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.ufs.sh",
      },
      {
        protocol: "https",
        hostname: "5v8ykjwg24.ufs.sh",
      },
      {
        protocol: "https",
        hostname: "www.sviet.ac.in",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "**.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "sviet.ac.in",
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/why-Godigitify",
        destination: "/why-godigitify",
      },
      {
        source: "/why-Godigitify/:path*",
        destination: "/why-godigitify/:path*",
      },
    ];
  },
};

export default nextConfig;
