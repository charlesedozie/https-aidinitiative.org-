import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "aidinitiative.org" },
      {
        protocol: "https",
        hostname: "www.emekaanaebonamfoundation.org",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "emekaanaebonamfoundation.org",
        pathname: "/**",
      },
    ]
  }
};

export default nextConfig;
