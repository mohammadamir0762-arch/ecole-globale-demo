/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export: page is served from a CDN, so TTFB is low.
  output: "export",
  poweredByHeader: false,
  turbopack: { root: import.meta.dirname },
  images: {
    // Images stay on Cloudinary, but every URL now gets f_auto,q_auto and the right width.
    loader: "custom",
    loaderFile: "./lib/cloudinary-loader.js",
    deviceSizes: [360, 480, 640, 720, 828, 1080, 1280, 1600, 1920],
    imageSizes: [64, 96, 128, 200, 256, 320],
  },
};

export default nextConfig;
