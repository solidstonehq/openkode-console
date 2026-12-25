
const nextConfig = {
  reactStrictMode: false,
  compress: false,
  poweredByHeader: false,
  experimental: {
    scrollRestoration: true,
    allowMiddlewareResponseBody: true
  },
  images: {
    domains: [
      'images-test.us-southeast-1.linodeobjects.com',
      'assets.blackslate.io',
      'assets.openkode.io',
    ],
  },
  compiler: {
    reactRemoveProperties: true,
    removeConsole: true,
  },
  generateBuildId: async () => {
    return '1.0.0'
  },
}

module.exports = nextConfig
