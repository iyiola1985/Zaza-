/** @type {import('next').NextConfig} */
const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isGhPages = process.env.GITHUB_ACTIONS === "true" && Boolean(repoName);

const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // Needed when the site is served from https://user.github.io/REPO/
  basePath: isGhPages && repoName !== `${process.env.GITHUB_REPOSITORY_OWNER}.github.io` ? `/${repoName}` : "",
  assetPrefix: isGhPages && repoName !== `${process.env.GITHUB_REPOSITORY_OWNER}.github.io` ? `/${repoName}/` : undefined,
  trailingSlash: true,
};

export default nextConfig;
