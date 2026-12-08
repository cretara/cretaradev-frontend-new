/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.credly.com",
      },
      {
        protocol: "https",
        hostname: "cretara.dev",
      },
    ],
  },
  reactStrictMode: true,
};

module.exports = nextConfig;
