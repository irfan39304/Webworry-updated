import type { NextConfig } from "next";

// Every page is static, so the build in out/ can be hosted anywhere.
// Images are already sized and compressed as WebP.
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
