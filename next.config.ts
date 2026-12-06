/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "97ask1nj20.ufs.sh",
      },
    ],
  },
};

module.exports = nextConfig;