import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
//  images:{
//   remotePatterns:[
//     {
//       protocol: 'https',
//       hostname: 'img.clerk.com'

//     },
//     {
//       protocol: 'https',
//       hostname: 'imgages.clerk.dev'
//     }
//   ]
//  }


// };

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
