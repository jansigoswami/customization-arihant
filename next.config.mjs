/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  images: { unoptimized: true },
  experimental: {
    serverActions: { bodySizeLimit: "15mb" },
  },
}

export default nextConfig
