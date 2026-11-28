// GitHub Pages serves the site from /<repo>/, so the export needs a basePath.
// On Vercel (or any root-domain host) nothing extra is needed.
const isGithubPages = process.env.GITHUB_PAGES === 'true';
const repo = 'ahmed-ramzy-portfolio';
const basePath = isGithubPages ? `/${repo}` : '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(isGithubPages
    ? {
        output: 'export',
        basePath,
        images: { unoptimized: true },
      }
    : {}),
};

export default nextConfig;
