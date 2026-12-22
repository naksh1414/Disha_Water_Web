/** @type {import('next').NextConfig} */
const nextConfig = {
  // the page was called Experience before it was renamed Achievements
  redirects: async () => [{ source: "/experience", destination: "/achievements", permanent: true }],
  images: {
    // Vercel's image optimizer has a monthly quota (Hobby) and answers 402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED once it is used up.
    // Photos are already resized WebP, and R2 uploads are served straight from R2_PUBLIC_URL, so they are served as they are.
    unoptimized: true,
  },
};
export default nextConfig;
