/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  poweredByHeader: false, // Disable the X-Powered-By header for security
  images: {
    loader: 'custom',
    loaderFile: './src/image-loader.ts',
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'productionsoundmixer.org',
      },
    ],
  },
};

export default nextConfig;
