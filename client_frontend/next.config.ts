import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Allow this origin in development so HMR and /_next requests work
  // when accessing the dev server from another device on the LAN.
  allowedDevOrigins: [
    // Adjust port if your dev server runs on a different port
    'http://192.168.2.124:3000',
  ],
};

export default nextConfig;
