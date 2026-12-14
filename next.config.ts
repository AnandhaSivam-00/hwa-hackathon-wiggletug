import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* config options here */
    cacheComponents: true,
    partialPrefetching: true,
    turbopack: {
        rules: {
            "*.css": {
                loaders: ["@tailwindcss/turbopack"],
                as: "*.css",
            },
        },
    },
    allowedDevOrigins: ["fonts.googleapis.com"],
    images: {
        formats: ['image/avif', 'image/webp'],
        qualities: [100, 75]
    },
};

export default nextConfig;