import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    // Sin optimización: la app usa <img> normales, no next/image; esto
    // cierra el endpoint /_next/image para picsum.photos.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
  dev: {
 allowedDevOrigins: ["*"],
  },
};

export default nextConfig;
