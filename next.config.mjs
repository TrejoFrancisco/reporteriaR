/** @type {import('next').NextConfig} */
import withBundleAnalyzer from "@next/bundle-analyzer";

const isAnalyzing = process.env.ANALYZE === "true";
const isTurbopack = process.env.TURBOPACK === "true"; 

const bundleAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const baseConfig = {
  turbopack: {
    // ...
  },
};

const nextConfig = isAnalyzing && !isTurbopack
  ? withBundleAnalyzer({ enabled: true })(baseConfig)
  : baseConfig;

export default nextConfig;
