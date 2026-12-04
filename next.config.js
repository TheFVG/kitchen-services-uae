/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  basePath: "/kitchen-services-uae",
  images: {
    formats: ["image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

module.exports = nextConfig;
