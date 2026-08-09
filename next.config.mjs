const isProd = process.env.NODE_ENV === 'production';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // 仅在生产构建时静态导出；dev 模式下 output:'export' 会让动态路由误判
  // 缺少 generateStaticParams（Next.js 14 dev 已知问题）
  ...(isProd ? { output: 'export' } : {}),
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
