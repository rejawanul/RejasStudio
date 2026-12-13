import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      // Keep the Vercel preview domain from competing with the real one in search.
      {
        source: "/:path*",
        has: [{ type: "host", value: "rejastudio.vercel.app" }],
        destination: "https://rejastudio.com/:path*",
        permanent: true,
      },
      { source: "/portfolio", destination: "/#portfolio", permanent: false },
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/services", destination: "/#workflow", permanent: false },
      { source: "/agencies", destination: "/#experience", permanent: false },
    ];
  },
};

export default nextConfig;
