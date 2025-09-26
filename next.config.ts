import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'dummyjson.com',  //用戶頭像image
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.dummyjson.com', //產品圖片
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
