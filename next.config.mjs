/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Admin uploads in production are stored on Cloudflare R2 and served from R2_PUBLIC_URL.
    remotePatterns: process.env.R2_PUBLIC_URL ? [{ protocol: "https", hostname: new URL(process.env.R2_PUBLIC_URL).hostname }] : [],
  },
};
export default nextConfig;
