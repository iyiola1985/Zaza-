/** @type {import('next').NextConfig} */
const isGhPages = process.env.DEPLOY_TARGET === "gh-pages";

const nextConfig = {
  ...(isGhPages
    ? {
        output: "export",
        trailingSlash: true,
        basePath: "/zaza",
        assetPrefix: "/zaza/",
      }
    : {}),
  images: {
    unoptimized: isGhPages,
    formats: ["image/avif", "image/webp"],
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: isGhPages ? "/zaza" : "",
  },
};

export default nextConfig;
