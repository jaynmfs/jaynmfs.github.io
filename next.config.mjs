// A static export: `next build` writes plain files to out/, which GitHub Pages serves as they are.
// No server, no API routes, no cookies. jaynmfs.github.io is a user site, so it is served from the
// root and needs no basePath.

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // /work-experience/ is written as work-experience/index.html, which GitHub Pages serves.
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
