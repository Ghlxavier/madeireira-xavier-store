import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Configurações para imagens (loja com produtos madeireira)
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Typed routes experimentais (melhor DX)
  experimental: {
    typedRoutes: true,
  },
};

export default nextConfig;
