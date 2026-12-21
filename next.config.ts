import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  compress: true,
  turbopack: {
    root: "./",
  },
  agentRules: false,
  output: "standalone",
  typedRoutes: true,
  logging: {
    fetches: { fullUrl: true, hmrRefreshes: true },
    browserToTerminal: true,
    incomingRequests: true,
    serverFunctions: true,
  },
  experimental: {
    agentUpgrade: false,
    agentFeedback: false,
    optimizeServerReact: true,
    optimizeCss: true,
    optimizePackageImports: ["react", "react-dom"],
  },
  images: {
    remotePatterns: [
      new URL("https://media.valorant-api.com/**"),
      new URL("https://owcdn.net/img/**"),
      new URL("https://www.vlr.gg/img/**"),
    ],
  },
};

export default nextConfig;
