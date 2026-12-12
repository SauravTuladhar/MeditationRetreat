/** @type {import('next').NextConfig} */
const nextConfig = {
  // Plain <img> tags are used throughout instead of next/image so that
  // uploaded files (admin uploads, arbitrary external URLs) never need
  // per-client remotePatterns configuration — one less thing a
  // non-technical admin can misconfigure per deployment.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
