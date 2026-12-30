import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Lets React animate between pages, see src/app/components/motion.tsx
  experimental: { viewTransition: true },
};

export default nextConfig;
