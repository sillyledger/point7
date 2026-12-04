import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Project slugs dropped their hyphens.
      { source: "/absurd/random-facts", destination: "/absurd/randomfacts", permanent: true },
      { source: "/absurd/stupid-hit", destination: "/absurd/stupidhit", permanent: true },
      // /studio was renamed to /builds.
      { source: "/studio", destination: "/builds", permanent: true },
    ];
  },
};

export default nextConfig;
