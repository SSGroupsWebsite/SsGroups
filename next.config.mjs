// Uploaded images are served from our own ImageKit account only.
const imagekit = (process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT || "").replace(/\/$/, "");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Set BUILD_CPUS=2 if the build runs out of memory on a small machine.
  experimental: process.env.BUILD_CPUS ? { cpus: Number(process.env.BUILD_CPUS) } : {},
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: imagekit ? [new URL(`${imagekit}/**`)] : [],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
