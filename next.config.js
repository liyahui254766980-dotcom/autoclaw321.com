/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 输出静态文件
  output: "export",
  // 减少内存使用
  productionBrowserSourceMaps: false,
  swcMinify: true,
  // 允许外部图片
  images: {
    unoptimized: true, // 静态导出时不需要图片优化
  },
  // 禁用部分优化功能以减少内存消耗
  compiler: {
    removeConsole: false,
  },
  // 限制并发
  webpack: (config, { dev, isServer }) => {
    if (!dev && !isServer) {
      config.optimization.splitChunks.maxInitialRequests = 8;
      config.optimization.splitChunks.maxAsyncRequests = 8;
      config.optimization.minimize = true;
    }
    // 减少 worker 数量
    config.workerParallelJobs = 1;
    config.parallelism = 1;
    return config;
  },
  // 实验性：减少内存使用
  experimental: {
    serverComponentsExternalPackages: [],
  },
};

module.exports = nextConfig;
