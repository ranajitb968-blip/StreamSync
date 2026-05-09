import type { NextConfig } from "next";



/** @type {import('next').NextConfig} */
const nextConfig : NextConfig = {
    reactStrictMode: true,
    env: {
        BACKEND_URL: process.env.BACKEND_URL,
    },

  images: {
    domains: ['img.clerk.com'],
  },


};

module.exports = nextConfig;


export default nextConfig;
