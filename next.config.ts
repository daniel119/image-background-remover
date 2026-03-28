import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

// Required for Cloudflare Pages
// See: https://nextjs.cloudflare.com
import { setupDevPlatform } from "@cloudflare/next-on-pages/next-dev";
if (process.env.NODE_ENV === "development") {
  await setupDevPlatform();
}

export default nextConfig;
