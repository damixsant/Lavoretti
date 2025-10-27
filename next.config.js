/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    typedRoutes: true
  },
  images: {
    remotePatterns: [
      {protocol: 'https', hostname: '**'}
    ]
  },
  i18n: {
    locales: ['it', 'en', 'es', 'fr'],
    defaultLocale: 'it'
  }
};

module.exports = nextConfig;

