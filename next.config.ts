import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for Netlify deployment - disabled for development
  // output: 'standalone',
  
  images: {
    // Netlify supports Next.js Image Optimization with the Next.js plugin
    unoptimized: false,
    domains: [], // Add your image domains here if using external images
  },
  
  // Enable React strict mode for better development practices
  reactStrictMode: true,
  
  // Optimize for production
  poweredByHeader: false,
  
  // Compress responses
  compress: true,
};

export default nextConfig;