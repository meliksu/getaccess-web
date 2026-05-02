import { execSync } from "node:child_process";
import type { NextConfig } from "next";

// Build-time Git-SHA. Funktioniert sowohl lokal als auch im Cloud-Build,
// fällt auf "local" zurück wenn kein git verfügbar ist.
const gitSha = (() => {
  if (process.env.NEXT_PUBLIC_BUILD_SHA) return process.env.NEXT_PUBLIC_BUILD_SHA;
  try {
    return execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim();
  } catch {
    return "local";
  }
})();

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Firebase App Hosting → Cloud Run. Standalone-Output funktioniert auch im
  // Flat-Projekt zuverlässig und reduziert die Container-Größe.
  output: "standalone",
  experimental: {
    optimizePackageImports: ["lucide-react", "motion"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  env: {
    NEXT_PUBLIC_BUILD_SHA: gitSha,
  },
};

export default config;
