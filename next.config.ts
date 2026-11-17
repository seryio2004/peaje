import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,

  images: {
    unoptimized: true,
  },

  experimental: {
    useTypeScriptCli: false,
    globalNotFound: true,
  },
};

export default nextConfig;