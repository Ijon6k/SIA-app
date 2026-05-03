import type { NextConfig } from "next";

const origins = process.env.ALLOWED_DEV_ORIGINS 
  ? process.env.ALLOWED_DEV_ORIGINS.split(',').map(s => s.trim()) 
  : [];

const nextConfig: NextConfig = {
  allowedDevOrigins: origins,
};

export default nextConfig;
