/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // AVIF is the smallest; WebP is the fallback. Optimized files are cached for a year,
    // so each size is only encoded once.
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
  },
};
export default nextConfig;
