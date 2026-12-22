import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Merged duplicate guides (Dec 2026): send old URLs and their search ranking to the combined post.
  async redirects() {
    return [
      {
        source:      "/blog/how-often-should-you-have-your-home-professionally-cleaned",
        destination: "/blog/how-often-should-i-get-my-house-cleaned",
        permanent:   true,
      },
      {
        source:      "/blog/how-to-prepare-your-home-for-a-professional-cleaner",
        destination: "/blog/what-to-do-before-cleaners-come",
        permanent:   true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
