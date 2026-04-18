import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // 静态导出配置 - 用于部署到静态托管服务
  output: 'export',
  
  // 图片配置 - 静态导出需要配置 images
  images: {
    unoptimized: true,  // 静态导出需要禁用图片优化
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*',
        pathname: '/**',
      },
    ],
  },
  
  // 开发环境允许的域名
  allowedDevOrigins: ['*.dev.coze.site'],
};

export default nextConfig;
