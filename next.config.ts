import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Project slugs dropped their hyphens.
      { source: "/absurd/random-facts", destination: "/absurd/randomfacts", permanent: true },
      { source: "/absurd/stupid-hit", destination: "/absurd/stupidhit", permanent: true },
      // /studio was renamed to /builds.
      { source: "/studio", destination: "/builds", permanent: true },
      // Sorano shut down; its roadmaps live here now.
      { source: "/builds/sorano", destination: "/roadmap", permanent: true },
    ];
  },
};

export default nextConfig;
