/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  distDir: "../sake-library",
  basePath: "/sake-library",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
