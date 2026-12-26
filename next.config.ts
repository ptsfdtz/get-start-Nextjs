import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: __dirname,
  ...(process.env.STATIC_PREVIEW === "1"
    ? { output: "export" as const, basePath: "/get-start-Nextjs", trailingSlash: true }
    : {}),
};

export default nextConfig;
