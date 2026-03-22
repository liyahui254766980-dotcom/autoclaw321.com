/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 减少内存使用
  productionBrowserSourceMaps: false,
  swcMinify: true,
  // 限制并发工作线程
  webpack: (config, { dev, isServer }) => {
    if (!dev && !isServer) {
      config.optimization.splitChunks.maxInitialRequests = 15;
      config.optimization.splitChunks.maxAsyncRequests = 15;
    }
    return config;
  },
};

module.exports = nextConfig;
