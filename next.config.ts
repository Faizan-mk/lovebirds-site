import type { NextConfig } from "next";

// A static site: `next build` writes plain HTML to out/, which any host
// (Amplify, Vercel, Netlify, cPanel) can serve without a Node server.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
