/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // The stylesheet is tiny, so inlining it removes a render-blocking request
    inlineCss: true,
  },
};

export default nextConfig;
