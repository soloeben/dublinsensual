import type { NextConfig } from "next";

// Static export: the build output (dist/) is plain HTML/CSS/JS that uploads to the
// Sered/cPanel Apache host exactly like the previous site did. No Node server needed.
const config: NextConfig = {
  output: "export",
  // Production builds land in dist/ (what deploy.sh uploads). Dev keeps its cache in .next so it can never leak into a deploy.
  distDir: process.env.NODE_ENV === "production" ? "dist" : ".next",
  trailingSlash: true, // /venue/ -> venue/index.html, so Apache serves clean URLs with no rewrite rules
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default config;
