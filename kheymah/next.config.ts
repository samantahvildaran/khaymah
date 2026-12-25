/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
    domains: ["admin.kheymah.com", "kheymah.com", "kheymah.liara.run"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "kheymah.com",
      },
    ],
  },
  // experimental: {
  //   optimizePackageImports: ["axios"],
  // },
  // output: "export",
  output: "standalone",
  trailingSlash: true,
};

const withBundleAnalyzer = require("@next/bundle-analyzer")({
  enabled: process.env.ANALYZE === "true",
});

module.exports = withBundleAnalyzer(nextConfig);
