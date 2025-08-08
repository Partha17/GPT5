/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    typedRoutes: true
  },
  i18n: {
    locales: ["en", "hi", "es", "fr", "de"],
    defaultLocale: "en"
  }
};

module.exports = nextConfig;

