import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const configuredBasePath = process.env.NEXT_PUBLIC_BASE_PATH;
const resolvedBasePath =
  configuredBasePath === "/"
    ? ""
    : configuredBasePath !== undefined
      ? configuredBasePath
      : isProd
        ? "/ai-park"
        : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: resolvedBasePath,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    cpus: 1,
  },
};

export default nextConfig;
