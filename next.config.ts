import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  async redirects() {
    // Catering moved from /services to /catering when apparel and catering got their own pages.
    return [{ source: "/services", destination: "/catering", permanent: true }];
  },
};

export default nextConfig;
